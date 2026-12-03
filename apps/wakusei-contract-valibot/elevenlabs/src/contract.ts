import { oc } from '@orpc/contract'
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
  GetVoicesV2ResponseModelSchema,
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
  UpdateDocumentChunkingOverrideResponseModelSchema,
  UpdateMemberUsageLimitResponseModelSchema,
  UpdateOrderRequestSchema,
  UpdateOrderResponseSchema,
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
} from './components'

export const contract = {
  getV1History: oc
    .route({
      method: 'GET',
      path: '/v1/history',
      tags: ['speech-history'],
      summary: 'List Generated Items',
      description:
        'Returns a list of your generated audio (e.g. text to speech, speech to speech, Studio, dubbing). Music and SFX generations are not included and cannot currently be retrieved via the API.',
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
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '100',
            ),
            v.description(
              'How many history items to return at maximum. Can not exceed 1000, defaults to 100.',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        start_after_history_item_id: v.optional(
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
              'After which ID to start fetching, use this parameter to paginate across a large collection of history items. In case this parameter is not provided history items will be fetched starting from the most recently created one ordered descending by their creation date.',
            ),
          ),
        ),
        voice_id: v.optional(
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
              'Voice ID to be filtered for, you can use GET https://api.elevenlabs.io/v1/voices to receive a list of voices and their IDs.',
            ),
          ),
        ),
        model_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Model ID to filter history items by.'),
            v.metadata({ examples: ['eleven_turbo_v2', 'eleven_multilingual_v2'] }),
          ),
        ),
        date_before_unix: v.optional(
          v.pipe(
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
            v.description('Unix timestamp to filter history items before this date (exclusive).'),
            v.metadata({ examples: [1640995200] }),
          ),
        ),
        date_after_unix: v.optional(
          v.pipe(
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
            v.description('Unix timestamp to filter history items after this date (inclusive).'),
            v.metadata({ examples: [1640995200] }),
          ),
        ),
        sort_direction: v.optional(
          v.pipe(
            v.optional(
              v.union([
                v.picklist(['asc', 'desc']),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
              'desc',
            ),
            v.description('Sort direction for the results.'),
            v.metadata({ examples: ['desc', 'asc'] }),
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
            v.description('search term used for filtering'),
            v.metadata({ examples: ['In the land far far away'] }),
          ),
        ),
        source: v.optional(
          v.pipe(
            v.union([
              v.picklist(['TTS', 'STS', 'Flows']),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Source of the generated history item'),
            v.metadata({ examples: ['TTS'] }),
          ),
        ),
        sources: v.optional(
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
                    v.array(v.picklist(['TTS', 'STS', 'Flows'])),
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
              'Sources of the generated history items, matching any of them. Cannot be combined with source.',
            ),
            v.metadata({ examples: [['TTS', 'STS']] }),
          ),
        ),
      }),
    )
    .output(GetSpeechHistoryResponseModelSchema),
  getV1HistoryHistoryItemId: oc
    .route({
      method: 'GET',
      path: '/v1/history/{history_item_id}',
      tags: ['speech-history'],
      summary: 'Get History Item',
      description: 'Retrieves a history item.',
      successDescription: 'Successful Response',
    })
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
    .output(SpeechHistoryItemResponseModelSchema),
  deleteV1HistoryHistoryItemId: oc
    .route({
      method: 'DELETE',
      path: '/v1/history/{history_item_id}',
      tags: ['speech-history'],
      summary: 'Delete History Item',
      description: 'Delete a history item by its ID',
      successDescription: 'Successful Response',
    })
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
    .output(DeleteHistoryItemResponseSchema),
  getV1HistoryHistoryItemIdAudio: oc
    .route({
      method: 'GET',
      path: '/v1/history/{history_item_id}/audio',
      tags: ['speech-history'],
      summary: 'Get Audio From History Item',
      description: 'Returns the audio of an history item.',
      successDescription: 'The audio file of the history item.',
    })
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
    ),
  postV1HistoryDownload: oc
    .route({
      method: 'POST',
      path: '/v1/history/download',
      tags: ['speech-history'],
      summary: 'Download History Items',
      description:
        'Download one or more history items. If one history item ID is provided, we will return a single audio file. If more than one history item IDs are provided, we will provide the history items packed into a .zip file.',
      successDescription:
        'The requested audio file, or a zip file containing multiple audio files when multiple history items are requested.',
    })
    .input(BodyDownloadHistoryItemsV1HistoryDownloadPostSchema),
  postV1SoundGeneration: oc
    .route({
      method: 'POST',
      path: '/v1/sound-generation',
      tags: ['sound-generation'],
      summary: 'Sound Generation',
      description:
        'Turn text into sound effects for your videos, voice-overs or video games using the most advanced sound effects models in the world.',
      successDescription:
        'The generated sound effect audio, encoded in the specified `output_format`.',
    })
    .input(
      v.object({
        output_format: v.optional(
          v.pipe(
            v.optional(
              v.union([NonStreamingOutputFormatsSchema, AllowedOutputFormatsSchema]),
              'mp3_44100_128',
            ),
            v.description(
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
            ),
          ),
        ),
        enable_logging: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description(
              'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
            ),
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
        loop: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description('Whether to create a sound effect that loops smoothly.'),
          ),
        ),
        duration_seconds: v.optional(
          v.pipe(
            v.union([v.number(), v.null()]),
            v.description(
              'The duration of the sound which will be generated in seconds. Must be at least 0.5 and at most 30. If set to None we will guess the optimal duration using the prompt. Defaults to None.',
            ),
          ),
        ),
        prompt_influence: v.optional(
          v.pipe(
            v.optional(v.union([v.number(), v.null()]), 0.3),
            v.description(
              'A higher prompt influence makes your generation follow the prompt more closely while also making generations less variable. Must be a value between 0 and 1. Defaults to 0.3.',
            ),
          ),
        ),
        model_id: v.optional(SFXModelIdSchema),
      }),
    ),
  postV1AudioIsolation: oc.route({
    method: 'POST',
    path: '/v1/audio-isolation',
    tags: ['audio-isolation'],
    summary: 'Audio Isolation',
    description: 'Removes background noise from audio',
    successDescription: 'Successful Response',
  }),
  getV1AudioIsolationHistory: oc
    .route({
      method: 'GET',
      path: '/v1/audio-isolation/history',
      tags: ['audio-isolation'],
      summary: 'Get Audio Isolation History',
      description: 'Returns a list of all your audio isolation generations.',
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
              '100',
            ),
            v.description('How many history items to return at maximum. Defaults to 100.'),
            v.metadata({ default: 100 }),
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
            v.description(
              'Page number for search pagination (1-based). Only used when search is provided.',
            ),
            v.metadata({ default: 1 }),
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
            v.description(
              'Optional search term used for filtering audio isolation history (title/text).',
            ),
            v.metadata({ examples: ['podcast', 'lecture'] }),
          ),
        ),
      }),
    )
    .output(GetAudioIsolationHistoryResponseModelSchema),
  deleteV1AudioIsolationHistoryHistoryItemId: oc
    .route({
      method: 'DELETE',
      path: '/v1/audio-isolation/history/{history_item_id}',
      tags: ['audio-isolation'],
      summary: 'Delete Audio Isolation History Item',
      description:
        'Deletes a specific audio isolation history item and the associated media files.',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        history_item_id: v.pipe(
          v.string(),
          v.description('Identifier of the audio isolation history item.'),
        ),
      }),
    ),
  postV1AudioIsolationStream: oc.route({
    method: 'POST',
    path: '/v1/audio-isolation/stream',
    tags: ['audio-isolation'],
    summary: 'Audio Isolation Stream',
    description: 'Removes background noise from audio and streams the result',
    successDescription: 'Successful Response',
  }),
  getV1AudioEffectsCatalog: oc
    .route({
      method: 'GET',
      path: '/v1/audio-effects/catalog',
      tags: ['audio-effects'],
      summary: 'Get Audio Effects Catalog',
      description:
        'Lists the filter presets, reverb environments, and background noises that `audio_effects` can reference in Text to Speech, Text to Dialogue, and agent configurations.',
      successDescription: 'Successful Response',
    })
    .output(AudioEffectsCatalogResponseModelSchema),
  deleteV1VoicesVoiceIdSamplesSampleId: oc
    .route({
      method: 'DELETE',
      path: '/v1/voices/{voice_id}/samples/{sample_id}',
      tags: ['samples'],
      summary: 'Delete Sample',
      description: 'Removes a sample by its ID.',
      successDescription: 'Successful Response',
    })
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
    .output(DeleteSampleResponseModelSchema),
  getV1VoicesVoiceIdSamplesSampleIdAudio: oc
    .route({
      method: 'GET',
      path: '/v1/voices/{voice_id}/samples/{sample_id}/audio',
      tags: ['samples'],
      summary: 'Get Audio From Sample',
      description: 'Returns the audio corresponding to a sample attached to a voice.',
      successDescription: 'Successful Response',
    })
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
    ),
  postV1TextToSpeechVoiceId: oc
    .route({
      method: 'POST',
      path: '/v1/text-to-speech/{voice_id}',
      tags: ['text-to-speech'],
      summary: 'Text To Speech',
      description: 'Converts text into speech using a voice of your choice and returns audio.',
      successDescription: 'The generated audio file',
    })
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        enable_logging: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description(
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
            ),
          ),
        ),
        optimize_streaming_latency: v.optional(
          v.pipe(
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
            v.description(
              'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        output_format: v.optional(
          v.pipe(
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
        ),
        text: v.pipe(
          v.string(),
          v.description('The text that will get converted into speech.'),
          v.metadata({ examples: ['This is a test for the API of ElevenLabs.'] }),
        ),
        model_id: v.optional(
          v.pipe(
            v.optional(v.string(), 'eleven_multilingual_v2'),
            v.description(
              'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for text to speech, you can check this using the can_do_text_to_speech property.',
            ),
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
        apply_text_normalization: v.optional(
          v.pipe(
            v.optional(v.picklist(['auto', 'on', 'off']), 'auto'),
            v.description(
              "This parameter controls text normalization with three modes: 'auto', 'on', and 'off'. When set to 'auto', the system will automatically decide whether to apply text normalization (e.g., spelling out numbers). With 'on', text normalization will always be applied, while with 'off', it will be skipped.",
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        apply_language_text_normalization: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'This parameter controls language text normalization. This helps with proper pronunciation of text in some supported languages. WARNING: This parameter can heavily increase the latency of the request. Currently only supported for Japanese.',
            ),
            v.metadata({ examples: [true], deprecated: true }),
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
    ),
  postV1TextToSpeechVoiceIdWithTimestamps: oc
    .route({
      method: 'POST',
      path: '/v1/text-to-speech/{voice_id}/with-timestamps',
      tags: ['text-to-speech'],
      summary: 'Text To Speech With Timestamps',
      description:
        'Generate speech from text with precise character-level timing information for audio-text synchronization.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        enable_logging: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description(
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
            ),
          ),
        ),
        optimize_streaming_latency: v.optional(
          v.pipe(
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
            v.description(
              'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        output_format: v.optional(
          v.pipe(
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
        ),
        text: v.pipe(
          v.string(),
          v.description('The text that will get converted into speech.'),
          v.metadata({ examples: ['This is a test for the API of ElevenLabs.'] }),
        ),
        model_id: v.optional(
          v.pipe(
            v.optional(v.string(), 'eleven_multilingual_v2'),
            v.description(
              'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for text to speech, you can check this using the can_do_text_to_speech property.',
            ),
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
        apply_text_normalization: v.optional(
          v.pipe(
            v.optional(v.picklist(['auto', 'on', 'off']), 'auto'),
            v.description(
              "This parameter controls text normalization with three modes: 'auto', 'on', and 'off'. When set to 'auto', the system will automatically decide whether to apply text normalization (e.g., spelling out numbers). With 'on', text normalization will always be applied, while with 'off', it will be skipped.",
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        apply_language_text_normalization: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'This parameter controls language text normalization. This helps with proper pronunciation of text in some supported languages. WARNING: This parameter can heavily increase the latency of the request. Currently only supported for Japanese.',
            ),
            v.metadata({ examples: [true], deprecated: true }),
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
    .output(AudioWithTimestampsResponseModelSchema),
  postV1TextToSpeechVoiceIdStream: oc
    .route({
      method: 'POST',
      path: '/v1/text-to-speech/{voice_id}/stream',
      tags: ['text-to-speech'],
      summary: 'Text To Speech Streaming',
      description:
        'Converts text into speech using a voice of your choice and returns audio as an audio stream.',
      successDescription: 'Streaming audio data',
    })
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        enable_logging: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description(
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
            ),
          ),
        ),
        optimize_streaming_latency: v.optional(
          v.pipe(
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
            v.description(
              'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        output_format: v.optional(
          v.pipe(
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
        ),
        text: v.pipe(
          v.string(),
          v.description('The text that will get converted into speech.'),
          v.metadata({ examples: ['This is a test for the API of ElevenLabs.'] }),
        ),
        model_id: v.optional(
          v.pipe(
            v.optional(v.string(), 'eleven_multilingual_v2'),
            v.description(
              'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for text to speech, you can check this using the can_do_text_to_speech property.',
            ),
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
        apply_text_normalization: v.optional(
          v.pipe(
            v.optional(v.picklist(['auto', 'on', 'off']), 'auto'),
            v.description(
              "This parameter controls text normalization with three modes: 'auto', 'on', and 'off'. When set to 'auto', the system will automatically decide whether to apply text normalization (e.g., spelling out numbers). With 'on', text normalization will always be applied, while with 'off', it will be skipped.",
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        apply_language_text_normalization: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'This parameter controls language text normalization. This helps with proper pronunciation of text in some supported languages. WARNING: This parameter can heavily increase the latency of the request. Currently only supported for Japanese.',
            ),
            v.metadata({ examples: [true], deprecated: true }),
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
    ),
  postV1TextToSpeechVoiceIdStreamWithTimestamps: oc
    .route({
      method: 'POST',
      path: '/v1/text-to-speech/{voice_id}/stream/with-timestamps',
      tags: ['text-to-speech'],
      summary: 'Text To Speech Streaming With Timestamps',
      description:
        'Converts text into speech using a voice of your choice and returns a stream of JSONs containing audio as a base64 encoded string together with information on when which character was spoken.',
      successDescription: 'Stream of transcription chunks',
    })
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        enable_logging: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description(
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
            ),
          ),
        ),
        optimize_streaming_latency: v.optional(
          v.pipe(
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
            v.description(
              'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        output_format: v.optional(
          v.pipe(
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
        ),
        text: v.pipe(
          v.string(),
          v.description('The text that will get converted into speech.'),
          v.metadata({ examples: ['This is a test for the API of ElevenLabs.'] }),
        ),
        model_id: v.optional(
          v.pipe(
            v.optional(v.string(), 'eleven_multilingual_v2'),
            v.description(
              'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for text to speech, you can check this using the can_do_text_to_speech property.',
            ),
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
        apply_text_normalization: v.optional(
          v.pipe(
            v.optional(v.picklist(['auto', 'on', 'off']), 'auto'),
            v.description(
              "This parameter controls text normalization with three modes: 'auto', 'on', and 'off'. When set to 'auto', the system will automatically decide whether to apply text normalization (e.g., spelling out numbers). With 'on', text normalization will always be applied, while with 'off', it will be skipped.",
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        apply_language_text_normalization: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'This parameter controls language text normalization. This helps with proper pronunciation of text in some supported languages. WARNING: This parameter can heavily increase the latency of the request. Currently only supported for Japanese.',
            ),
            v.metadata({ examples: [true], deprecated: true }),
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
    .output(StreamingAudioChunkWithTimestampsResponseModelSchema),
  postV1TextToDialogue: oc
    .route({
      method: 'POST',
      path: '/v1/text-to-dialogue',
      tags: ['text-to-dialogue'],
      summary: 'Text To Dialogue (Multi-Voice)',
      description:
        'Converts a list of text and voice ID pairs into speech (dialogue) and returns audio.',
      successDescription: 'The generated audio file',
    })
    .input(
      v.object({
        output_format: v.optional(
          v.pipe(
            v.optional(
              v.union([NonStreamingOutputFormatsSchema, AllowedOutputFormatsSchema]),
              'mp3_44100_128',
            ),
            v.description(
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
            ),
          ),
        ),
        enable_logging: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description(
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
            ),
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
        model_id: v.optional(
          v.pipe(
            v.optional(v.string(), 'eleven_v3'),
            v.description(
              'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for text to speech, you can check this using the can_do_text_to_speech property.',
            ),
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
        apply_text_normalization: v.optional(
          v.pipe(
            v.optional(v.picklist(['auto', 'on', 'off']), 'auto'),
            v.description(
              "This parameter controls text normalization with three modes: 'auto', 'on', and 'off'. When set to 'auto', the system will automatically decide whether to apply text normalization (e.g., spelling out numbers). With 'on', text normalization will always be applied, while with 'off', it will be skipped.",
            ),
            v.metadata({ examples: [true] }),
          ),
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
    ),
  postV1TextToDialogueStream: oc
    .route({
      method: 'POST',
      path: '/v1/text-to-dialogue/stream',
      tags: ['text-to-dialogue'],
      summary: 'Text To Dialogue (Multi-Voice) Streaming',
      description:
        'Converts a list of text and voice ID pairs into speech (dialogue) and returns an audio stream.',
      successDescription: 'Streaming audio data',
    })
    .input(
      v.object({
        output_format: v.optional(
          v.pipe(
            v.optional(AllowedOutputFormatsSchema, 'mp3_44100_128'),
            v.description(
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
            ),
          ),
        ),
        enable_logging: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description(
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
            ),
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
        model_id: v.optional(
          v.pipe(
            v.optional(v.string(), 'eleven_v3'),
            v.description(
              'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for text to speech, you can check this using the can_do_text_to_speech property.',
            ),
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
        apply_text_normalization: v.optional(
          v.pipe(
            v.optional(v.picklist(['auto', 'on', 'off']), 'auto'),
            v.description(
              "This parameter controls text normalization with three modes: 'auto', 'on', and 'off'. When set to 'auto', the system will automatically decide whether to apply text normalization (e.g., spelling out numbers). With 'on', text normalization will always be applied, while with 'off', it will be skipped.",
            ),
            v.metadata({ examples: [true] }),
          ),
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
    ),
  postV1TextToDialogueStreamWithTimestamps: oc
    .route({
      method: 'POST',
      path: '/v1/text-to-dialogue/stream/with-timestamps',
      tags: ['text-to-dialogue'],
      summary: 'Text To Dialogue Streaming With Timestamps',
      description:
        'Converts a list of text and voice ID pairs into speech (dialogue) and returns a stream of JSON blobs containing audio as a base64 encoded string and timestamps',
      successDescription: 'Stream of transcription chunks',
    })
    .input(
      v.object({
        output_format: v.optional(
          v.pipe(
            v.optional(AllowedOutputFormatsSchema, 'mp3_44100_128'),
            v.description(
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
            ),
          ),
        ),
        enable_logging: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description(
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
            ),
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
        model_id: v.optional(
          v.pipe(
            v.optional(v.string(), 'eleven_v3'),
            v.description(
              'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for text to speech, you can check this using the can_do_text_to_speech property.',
            ),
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
        apply_text_normalization: v.optional(
          v.pipe(
            v.optional(v.picklist(['auto', 'on', 'off']), 'auto'),
            v.description(
              "This parameter controls text normalization with three modes: 'auto', 'on', and 'off'. When set to 'auto', the system will automatically decide whether to apply text normalization (e.g., spelling out numbers). With 'on', text normalization will always be applied, while with 'off', it will be skipped.",
            ),
            v.metadata({ examples: [true] }),
          ),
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
    .output(StreamingAudioChunkWithTimestampsAndVoiceSegmentsResponseModelSchema),
  postV1TextToDialogueWithTimestamps: oc
    .route({
      method: 'POST',
      path: '/v1/text-to-dialogue/with-timestamps',
      tags: ['text-to-dialogue'],
      summary: 'Text To Dialogue With Timestamps',
      description:
        'Generate dialogue from text with precise character-level timing information for audio-text synchronization.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        output_format: v.optional(
          v.pipe(
            v.optional(
              v.union([NonStreamingOutputFormatsSchema, AllowedOutputFormatsSchema]),
              'mp3_44100_128',
            ),
            v.description(
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
            ),
          ),
        ),
        enable_logging: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description(
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
            ),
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
        model_id: v.optional(
          v.pipe(
            v.optional(v.string(), 'eleven_v3'),
            v.description(
              'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for text to speech, you can check this using the can_do_text_to_speech property.',
            ),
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
        apply_text_normalization: v.optional(
          v.pipe(
            v.optional(v.picklist(['auto', 'on', 'off']), 'auto'),
            v.description(
              "This parameter controls text normalization with three modes: 'auto', 'on', and 'off'. When set to 'auto', the system will automatically decide whether to apply text normalization (e.g., spelling out numbers). With 'on', text normalization will always be applied, while with 'off', it will be skipped.",
            ),
            v.metadata({ examples: [true] }),
          ),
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
    .output(AudioWithTimestampsAndVoiceSegmentsResponseModelSchema),
  postV1VoiceChangerVoiceId: oc
    .route({
      method: 'POST',
      path: '/v1/voice-changer/{voice_id}',
      tags: ['voice-changer'],
      summary: 'Voice Changer',
      description:
        'Transform audio from one voice to another. Maintain full control over emotion, timing and delivery.',
      successDescription: 'The generated audio file',
    })
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        enable_logging: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description(
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
            ),
          ),
        ),
        optimize_streaming_latency: v.optional(
          v.pipe(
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
            v.description(
              'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        output_format: v.optional(
          v.pipe(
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
        ),
      }),
    ),
  postV1VoiceChangerVoiceIdStream: oc
    .route({
      method: 'POST',
      path: '/v1/voice-changer/{voice_id}/stream',
      tags: ['voice-changer'],
      summary: 'Voice Changer Streaming',
      description:
        'Stream audio from one voice to another. Maintain full control over emotion, timing and delivery.',
      successDescription: 'Streaming audio data',
    })
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        enable_logging: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description(
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
            ),
          ),
        ),
        optimize_streaming_latency: v.optional(
          v.pipe(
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
            v.description(
              'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        output_format: v.optional(
          v.pipe(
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
        ),
      }),
    ),
  postV1TextToVoiceCreatePreviews: oc
    .route({
      method: 'POST',
      path: '/v1/text-to-voice/create-previews',
      tags: ['text-to-voice'],
      summary: '[Deprecated] Generate A Voice Preview From Description',
      description:
        '**Deprecated.** Use `POST /v1/text-to-voice/design` instead. Generate a custom voice based on voice description. This method returns a list of voice previews. Each preview has a generated_voice_id and a sample of the voice as base64 encoded mp3 audio. To create the voice use `POST /v1/text-to-voice` with the chosen `generated_voice_id`.',
      deprecated: true,
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        output_format: v.optional(
          v.pipe(
            v.optional(AllowedOutputFormatsSchema, 'mp3_44100_192'),
            v.description(
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
            ),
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
        auto_generate_text: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Whether to automatically generate a text suitable for the voice description.',
            ),
          ),
        ),
        loudness: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.minValue(-1), v.maxValue(1)), 0.5),
            v.description(
              'Controls the volume level of the generated voice. -1 is quietest, 1 is loudest, 0 corresponds to roughly -24 LUFS.',
            ),
            v.metadata({ examples: [0.5] }),
          ),
        ),
        quality: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.minValue(-1), v.maxValue(1)), 0.9),
            v.description('Higher quality results in better voice output but less variety.'),
            v.metadata({ examples: [0.9] }),
          ),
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
        guidance_scale: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(100)), 5),
            v.description(
              'Controls how closely the AI follows the prompt. Lower numbers give the AI more freedom to be creative, while higher numbers force it to stick more to the prompt. High numbers can cause voice to sound artificial or robotic. We recommend to use longer, more detailed prompts at lower Guidance Scale.',
            ),
            v.metadata({ examples: [5] }),
          ),
        ),
        should_enhance: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Whether to enhance the voice description using AI to add more detail and improve voice generation quality. When enabled, the system will automatically expand simple prompts into more detailed voice descriptions. Defaults to False',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(VoicePreviewsResponseModelSchema),
  postV1TextToVoice: oc
    .route({
      method: 'POST',
      path: '/v1/text-to-voice',
      tags: ['text-to-voice'],
      summary: 'Create A New Voice From Voice Preview',
      description:
        'Create a voice from previously generated voice preview. This endpoint should be called after you fetched a generated_voice_id using POST /v1/text-to-voice/design or POST /v1/text-to-voice/:voice_id/remix.',
      successDescription: 'Successful Response',
    })
    .input(BodyCreateANewVoiceFromVoicePreviewV1TextToVoicePostSchema)
    .output(VoiceResponseModelSchema),
  postV1TextToVoiceDesign: oc
    .route({
      method: 'POST',
      path: '/v1/text-to-voice/design',
      tags: ['text-to-voice'],
      summary: 'Design A Voice.',
      description:
        'Design a voice via a prompt. This method returns a list of voice previews. Each preview has a generated_voice_id and a sample of the voice as base64 encoded mp3 audio. To create a voice use the generated_voice_id of the preferred preview with the /v1/text-to-voice endpoint.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        output_format: v.optional(
          v.pipe(
            v.optional(AllowedOutputFormatsSchema, 'mp3_44100_192'),
            v.description(
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
            ),
          ),
        ),
        voice_description: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(1000)),
          v.description('Description to use for the created voice.'),
          v.metadata({ examples: ['A sassy squeaky mouse'] }),
        ),
        model_id: v.optional(
          v.pipe(
            v.optional(
              v.picklist(['eleven_multilingual_ttv_v2', 'eleven_ttv_v3']),
              'eleven_multilingual_ttv_v2',
            ),
            v.description(
              'Model to use for the voice generation. Possible values: eleven_multilingual_ttv_v2, eleven_ttv_v3.',
            ),
            v.metadata({ examples: ['eleven_multilingual_ttv_v2'] }),
          ),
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
        auto_generate_text: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Whether to automatically generate a text suitable for the voice description.',
            ),
          ),
        ),
        loudness: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.minValue(-1), v.maxValue(1)), 0.5),
            v.description(
              'Controls the volume level of the generated voice. -1 is quietest, 1 is loudest, 0 corresponds to roughly -24 LUFS.',
            ),
            v.metadata({ examples: [0.5] }),
          ),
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
        guidance_scale: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(100)), 5),
            v.description(
              'Controls how closely the AI follows the prompt. Lower numbers give the AI more freedom to be creative, while higher numbers force it to stick more to the prompt. High numbers can cause voice to sound artificial or robotic. We recommend to use longer, more detailed prompts at lower Guidance Scale.',
            ),
            v.metadata({ examples: [5] }),
          ),
        ),
        stream_previews: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Determines whether the Text to Voice previews should be included in the response. If true, only the generated IDs will be returned which can then be streamed via the /v1/text-to-voice/:generated_voice_id/stream endpoint.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        should_enhance: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Whether to enhance the voice description using AI to add more detail and improve voice generation quality. When enabled, the system will automatically expand simple prompts into more detailed voice descriptions. Defaults to False',
            ),
            v.metadata({ examples: [true] }),
          ),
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
    .output(VoicePreviewsResponseModelSchema),
  postV1TextToVoiceVoiceIdRemix: oc
    .route({
      method: 'POST',
      path: '/v1/text-to-voice/{voice_id}/remix',
      tags: ['text-to-voice'],
      summary: 'Remix A Voice.',
      description:
        'Remix an existing voice via a prompt. This method returns a list of voice previews. Each preview has a generated_voice_id and a sample of the voice as base64 encoded mp3 audio. To create a voice use the generated_voice_id of the preferred preview with the /v1/text-to-voice endpoint.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        output_format: v.optional(
          v.pipe(
            v.optional(AllowedOutputFormatsSchema, 'mp3_44100_192'),
            v.description(
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
            ),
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
        auto_generate_text: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Whether to automatically generate a text suitable for the voice description.',
            ),
          ),
        ),
        loudness: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.minValue(-1), v.maxValue(1)), 0.5),
            v.description(
              'Controls the volume level of the generated voice. -1 is quietest, 1 is loudest, 0 corresponds to roughly -24 LUFS.',
            ),
            v.metadata({ examples: [0.5] }),
          ),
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
        guidance_scale: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(100)), 2),
            v.description(
              'Controls how closely the AI follows the prompt. Lower numbers give the AI more freedom to be creative, while higher numbers force it to stick more to the prompt. High numbers can cause voice to sound artificial or robotic. We recommend to use longer, more detailed prompts at lower Guidance Scale.',
            ),
            v.metadata({ examples: [5] }),
          ),
        ),
        stream_previews: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Determines whether the Text to Voice previews should be included in the response. If true, only the generated IDs will be returned which can then be streamed via the /v1/text-to-voice/:generated_voice_id/stream endpoint.',
            ),
            v.metadata({ examples: [true] }),
          ),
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
    .output(VoicePreviewsResponseModelSchema),
  getV1TextToVoiceGeneratedVoiceIdStream: oc
    .route({
      method: 'GET',
      path: '/v1/text-to-voice/{generated_voice_id}/stream',
      tags: ['text-to-voice'],
      summary: 'Text To Voice Preview Streaming',
      description:
        'Stream a voice preview that was created via the /v1/text-to-voice/design endpoint.',
      successDescription: 'Streaming audio data',
    })
    .input(
      v.object({
        generated_voice_id: v.pipe(
          v.string(),
          v.description('The generated_voice_id to stream.'),
          v.metadata({ examples: ['37HceQefKmEi3bGovXjL'] }),
        ),
      }),
    ),
  getV1User: oc
    .route({
      method: 'GET',
      path: '/v1/user',
      summary: 'Get User Info',
      description: 'Gets information about the user',
      successDescription: 'Successful Response',
    })
    .output(UserResponseModelSchema),
  getV1UserSubscription: oc
    .route({
      method: 'GET',
      path: '/v1/user/subscription',
      summary: 'Get User Subscription Info',
      description: 'Gets extended information about the users subscription',
      successDescription: 'Successful Response',
    })
    .output(ExtendedSubscriptionResponseModelSchema),
  getV1VoicesCollections: oc
    .route({
      method: 'GET',
      path: '/v1/voices/collections',
      tags: ['voices'],
      summary: 'List Voice Collections',
      description: 'Returns all the voice collections the user has access to, sorted by title.',
      successDescription: 'Successful Response',
    })
    .output(GetUserVoiceCollectionsResponseModelSchema),
  postV1VoicesCollections: oc
    .route({
      method: 'POST',
      path: '/v1/voices/collections',
      tags: ['voices'],
      summary: 'Create Voice Collection',
      description: 'Creates a new voice collection. The caller becomes its admin.',
      successDescription: 'Successful Response',
    })
    .input(BodyCreateVoiceCollectionV1VoicesCollectionsPostSchema)
    .output(UserVoiceCollectionResponseModelSchema),
  getV1VoicesCollectionsCollectionId: oc
    .route({
      method: 'GET',
      path: '/v1/voices/collections/{collection_id}',
      tags: ['voices'],
      summary: 'Get Voice Collection',
      description: 'Returns a voice collection the user has access to.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ collection_id: v.pipe(v.string(), v.description('Collection ID.')) }))
    .output(UserVoiceCollectionResponseModelSchema),
  deleteV1VoicesCollectionsCollectionId: oc
    .route({
      method: 'DELETE',
      path: '/v1/voices/collections/{collection_id}',
      tags: ['voices'],
      summary: 'Delete Voice Collection',
      description:
        'Deletes a voice collection. The voices in it are not deleted. Requires admin access to the collection.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ collection_id: v.pipe(v.string(), v.description('Collection ID.')) }))
    .output(DeleteUserVoiceCollectionResponseModelSchema),
  patchV1VoicesCollectionsCollectionId: oc
    .route({
      method: 'PATCH',
      path: '/v1/voices/collections/{collection_id}',
      tags: ['voices'],
      summary: 'Update Voice Collection',
      description:
        'Updates the title and icon of a voice collection. Fields that are omitted are left unchanged. Requires editor access to the collection.',
      successDescription: 'Successful Response',
    })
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
    .output(UserVoiceCollectionResponseModelSchema),
  postV1VoicesCollectionsCollectionIdVoiceVoiceId: oc
    .route({
      method: 'POST',
      path: '/v1/voices/collections/{collection_id}/voice/{voice_id}',
      tags: ['voices'],
      summary: 'Add Voice To Collection',
      description:
        'Adds a voice to a voice collection. Adding a voice that is already in the collection succeeds without changes. Requires editor access to the collection.',
      successDescription: 'Successful Response',
    })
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
    .output(AddVoiceToUserVoiceCollectionResponseModelSchema),
  deleteV1VoicesCollectionsCollectionIdVoiceVoiceId: oc
    .route({
      method: 'DELETE',
      path: '/v1/voices/collections/{collection_id}/voice/{voice_id}',
      tags: ['voices'],
      summary: 'Remove Voice From Collection',
      description:
        'Removes a voice from a voice collection. The voice itself is not deleted. Requires editor access to the collection.',
      successDescription: 'Successful Response',
    })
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
    .output(RemoveVoiceFromUserVoiceCollectionResponseModelSchema),
  getV1VoicesSettingsDefault: oc
    .route({
      method: 'GET',
      path: '/v1/voices/settings/default',
      tags: ['voices', 'voices'],
      summary: 'Get Default Voice Settings.',
      description:
        'Gets the default settings for voices. "similarity_boost" corresponds to"Clarity + Similarity Enhancement" in the web app and "stability" corresponds to "Stability" slider in the web app.',
      successDescription: 'Successful Response',
    })
    .output(VoiceSettingsResponseModelSchema),
  getV1VoicesVoiceIdSettings: oc
    .route({
      method: 'GET',
      path: '/v1/voices/{voice_id}/settings',
      tags: ['voices', 'voices'],
      summary: 'Get Voice Settings',
      description:
        'Returns the settings for a specific voice. "similarity_boost" corresponds to"Clarity + Similarity Enhancement" in the web app and "stability" corresponds to "Stability" slider in the web app.',
      successDescription: 'Successful Response',
    })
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
    .output(VoiceSettingsResponseModelSchema),
  postV1VoicesVoiceIdSettingsEdit: oc
    .route({
      method: 'POST',
      path: '/v1/voices/{voice_id}/settings/edit',
      tags: ['voices', 'voices'],
      summary: 'Edit Voice Settings',
      description:
        'Edit your settings for a specific voice. "similarity_boost" corresponds to "Clarity + Similarity Enhancement" in the web app and "stability" corresponds to "Stability" slider in the web app.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        stability: v.optional(
          v.pipe(
            v.optional(v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]), 0.5),
            v.description(
              'Determines how stable the voice is and the randomness between each generation. Lower values introduce broader emotional range for the voice. Higher values can result in a monotonous voice with limited emotion.',
            ),
          ),
        ),
        use_speaker_boost: v.optional(
          v.pipe(
            v.optional(v.union([v.boolean(), v.null()]), true),
            v.description(
              'This setting boosts the similarity to the original speaker. Using this setting requires a slightly higher computational load, which in turn increases latency.',
            ),
          ),
        ),
        similarity_boost: v.optional(
          v.pipe(
            v.optional(v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]), 0.75),
            v.description(
              'Determines how closely the AI should adhere to the original voice when attempting to replicate it.',
            ),
          ),
        ),
        style: v.optional(
          v.pipe(
            v.optional(v.union([v.number(), v.null()]), 0),
            v.description(
              'Determines the style exaggeration of the voice. This setting attempts to amplify the style of the original speaker. It does consume additional computational resources and might increase latency if set to anything other than 0.',
            ),
          ),
        ),
        speed: v.optional(
          v.pipe(
            v.optional(v.union([v.number(), v.null()]), 1),
            v.description(
              'Adjusts the speed of the voice. A value of 1.0 is the default speed, while values less than 1.0 slow down the speech, and values greater than 1.0 speed it up.',
            ),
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
    .output(EditVoiceSettingsResponseModelSchema),
  getV1VoicesAccents: oc
    .route({
      method: 'GET',
      path: '/v1/voices/accents',
      tags: ['voices'],
      summary: 'Get Voice Accents',
      description: 'Gets the list of available accents in the shared voice library.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        language: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('If provided, only accents for this language code are returned.'),
            v.metadata({ examples: ['en'] }),
          ),
        ),
        model_id: v.optional(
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
              'If provided, returns the accents available for this model. Defaults to the most complete accent list when omitted.',
            ),
            v.metadata({ examples: ['eleven_v3'] }),
          ),
        ),
      }),
    )
    .output(GetVoiceAccentsResponseModelSchema),
  getV1Voices: oc
    .route({
      method: 'GET',
      path: '/v1/voices',
      tags: ['voices', 'voices'],
      summary: 'List Voices',
      description:
        "Returns a list of all available voices for a user. Stops working once the user's workspace exceeds 500 voices.",
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        show_legacy: v.optional(
          v.pipe(
            v.optional(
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
              'false',
            ),
            v.description(
              'If set to true, legacy premade voices will be included in responses from /v1/voices',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(GetVoicesResponseModelSchema),
  getV1VoicesVoiceId: oc
    .route({
      method: 'GET',
      path: '/v1/voices/{voice_id}',
      tags: ['voices', 'voices'],
      summary: 'Get Voice',
      description: 'Returns metadata about a specific voice.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        with_settings: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description(
              'This parameter is now deprecated. It is ignored and will be removed in a future version.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
      }),
    )
    .output(VoiceResponseModelSchema),
  deleteV1VoicesVoiceId: oc
    .route({
      method: 'DELETE',
      path: '/v1/voices/{voice_id}',
      tags: ['voices', 'voices'],
      summary: 'Delete Voice',
      description: 'Deletes a voice by its ID.',
      successDescription: 'Successful Response',
    })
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
    .output(DeleteVoiceResponseModelSchema),
  postV1VoicesVoiceIdEdit: oc
    .route({
      method: 'POST',
      path: '/v1/voices/{voice_id}/edit',
      tags: ['voices', 'voices'],
      summary: 'Edit Voice',
      description: 'Edit a voice created by you.',
      successDescription: 'Successful Response',
    })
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
    .output(EditVoiceResponseModelSchema),
  getV2Voices: oc
    .route({
      method: 'GET',
      path: '/v2/voices',
      tags: ['voices', 'voices'],
      summary: 'Get Voices V2',
      description:
        'Gets a list of all available voices for a user with search, filtering and pagination.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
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
            v.description(
              'The next page token to use for pagination. Returned from the previous request. Use this in combination with the has_more flag for reliable pagination.',
            ),
            v.metadata({ examples: ['0'] }),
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
              '10',
            ),
            v.description(
              'How many voices to return at maximum. Can not exceed 100, defaults to 10. Page 0 may include more voices due to default voices being included.',
            ),
            v.metadata({ default: 10 }),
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
            v.description(
              'Search term to filter voices by. Searches in name, description, labels, category.',
            ),
          ),
        ),
        sort: v.optional(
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
              "Which field to sort by, one of 'created_at_unix' or 'name'. 'created_at_unix' may not be available for older voices.",
            ),
            v.metadata({ examples: ['created_at_unix'] }),
          ),
        ),
        sort_direction: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description("Which direction to sort the voices in. 'asc' or 'desc'."),
            v.metadata({ examples: ['desc'] }),
          ),
        ),
        voice_type: v.optional(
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
              "Type of the voice to filter by. One of 'personal', 'community', 'default', 'workspace', 'non-default', 'non-community', 'saved'. 'non-default' is equal to all but 'default'. 'non-community' is equal to 'personal' and 'workspace' combined (excludes library copies). 'saved' is equal to non-default, but includes default voices if they have been added to a collection.",
            ),
          ),
        ),
        category: v.optional(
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
              "Category of the voice to filter by. One of 'premade', 'cloned', 'generated', 'professional'",
            ),
          ),
        ),
        fine_tuning_state: v.optional(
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
              "State of the voice's fine tuning to filter by. Applicable only to professional voices clones. One of 'draft', 'not_verified', 'not_started', 'queued', 'fine_tuning', 'fine_tuned', 'failed', 'delayed'",
            ),
          ),
        ),
        collection_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Collection ID to filter voices by.'),
          ),
        ),
        gender: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description("Gender used for filtering, based on the voice's 'gender' label."),
            v.metadata({ examples: ['male'] }),
          ),
        ),
        age: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description("Age used for filtering, based on the voice's 'age' label."),
            v.metadata({ examples: ['young'] }),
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
            v.description(
              "Languages used for filtering, based on the voice's 'language' label. Voices matching any of the given languages are returned.",
            ),
            v.metadata({ examples: [['en', 'es']] }),
          ),
        ),
        accent: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description("Accent used for filtering, based on the voice's 'accent' label."),
            v.metadata({ examples: ['american'] }),
          ),
        ),
        use_cases: v.optional(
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
            v.description(
              "Use cases used for filtering, based on the voice's 'use_case' label. Voices matching any of the given use cases are returned.",
            ),
            v.metadata({ examples: [['conversational', 'narrative_story']] }),
          ),
        ),
        min_notice_period_days: v.optional(
          v.pipe(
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
            v.description(
              'Filter to voices whose sharing notice period is at least the given number of days.',
            ),
            v.metadata({ examples: [30] }),
          ),
        ),
        include_custom_rates: v.optional(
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
              'Whether to include voices that have a custom sharing rate. Defaults to including them.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        include_live_moderated: v.optional(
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
              'Whether to include voices that have live moderation enabled. Defaults to including them.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        high_quality: v.optional(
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
              "When true, only return studio-quality voices (those whose category is 'high_quality').",
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        include_total_count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description(
              'Whether to include the total count of voices found in the response. NOTE: The total_count value is a live snapshot and may change between requests as users create, modify, or delete voices. For pagination, rely on the has_more flag instead. Only enable this when you actually need the total count (e.g., for display purposes), as it incurs a performance cost.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        voice_ids: v.optional(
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
            v.description('Voice IDs to lookup by. Maximum 100 voice IDs.'),
          ),
        ),
      }),
    )
    .output(GetVoicesV2ResponseModelSchema),
  postV1VoicesVoiceIdReplicateToIsolatedEnvironment: oc
    .route({
      method: 'POST',
      path: '/v1/voices/{voice_id}/replicate-to-isolated-environment',
      tags: ['voices', 'voices'],
      summary: 'Replicate Voice To Isolated Environment',
      description:
        'Replicates an Instant Voice Clone or Voice Design voice to a workspace in a different data residency. The target workspace must belong to the same consolidated billing group. The user must have VOICES_WRITE in the source workspace, and be an admin on the source voice. Human users (i.e. not service accounts) must also have VOICES_WRITE in the target workspace. This endpoint is available on the central environment only.',
      successDescription: 'Successful Response',
    })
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
        preserve_voice_id: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              'When true (default) the replicated voice keeps the same voice ID in the target residency; set to false to assign a new voice ID.',
            ),
          ),
        ),
      }),
    )
    .output(ReplicateVoiceToIsolatedEnvironmentResponseModelSchema),
  postV1VoicesAdd: oc
    .route({
      method: 'POST',
      path: '/v1/voices/add',
      tags: ['voices'],
      summary: 'Add Voice',
      description: 'Add a new voice to your collection of voices in VoiceLab.',
      successDescription: 'Successful Response',
    })
    .output(AddVoiceIVCResponseModelSchema),
  postV1VoicesAddPublicUserIdVoiceId: oc
    .route({
      method: 'POST',
      path: '/v1/voices/add/{public_user_id}/{voice_id}',
      tags: ['voices'],
      summary: 'Add Shared Voice',
      description: 'Add a shared voice to your collection of voices.',
      successDescription: 'Successful Response',
    })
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
        bookmarked: v.optional(v.optional(v.boolean(), true)),
      }),
    )
    .output(AddVoiceResponseModelSchema),
  postV1StudioPodcasts: oc
    .route({
      method: 'POST',
      path: '/v1/studio/podcasts',
      tags: ['studio'],
      summary: 'Create Podcast',
      description:
        'Create and auto-convert a podcast project. Currently, the LLM cost is covered by us but you will still be charged for the audio generation. In the future, you will be charged for both the LLM and audio generation costs.',
      successDescription: 'Successful Response',
    })
    .input(BodyCreatePodcastV1StudioPodcastsPostSchema)
    .output(PodcastProjectResponseModelSchema),
  postV1StudioProjectsProjectIdPronunciationDictionaries: oc
    .route({
      method: 'POST',
      path: '/v1/studio/projects/{project_id}/pronunciation-dictionaries',
      tags: ['studio'],
      summary: 'Create Pronunciation Dictionaries',
      description:
        'Create a set of pronunciation dictionaries acting on a project. This will automatically mark text within this project as requiring reconverting where the new dictionary would apply or the old one no longer does.',
      successDescription: 'Successful Response',
    })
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
        invalidate_affected_text: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              'This will automatically mark text in this project for reconversion when the new dictionary applies or the old one no longer does.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    )
    .output(CreatePronunciationDictionaryResponseModelSchema),
  getV1StudioProjects: oc
    .route({
      method: 'GET',
      path: '/v1/studio/projects',
      tags: ['studio'],
      summary: 'List Studio Projects',
      description: 'Returns a list of your Studio projects with metadata.',
      successDescription: 'Successful Response',
    })
    .output(GetProjectsResponseModelSchema),
  postV1StudioProjects: oc
    .route({
      method: 'POST',
      path: '/v1/studio/projects',
      tags: ['studio'],
      summary: 'Create Studio Project',
      description:
        'Creates a new Studio project, it can be either initialized as blank, from a document or from a URL.',
      successDescription: 'Successful Response',
    })
    .output(AddProjectResponseModelSchema),
  getV1StudioProjectsProjectId: oc
    .route({
      method: 'GET',
      path: '/v1/studio/projects/{project_id}',
      tags: ['studio'],
      summary: 'Get Studio Project',
      description:
        'Returns information about a specific Studio project. This endpoint returns more detailed information about a project than `GET /v1/studio`.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.description('The ID of the Studio project.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        share_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('The share ID of the project'),
          ),
        ),
      }),
    )
    .output(ProjectExtendedResponseModelSchema),
  postV1StudioProjectsProjectId: oc
    .route({
      method: 'POST',
      path: '/v1/studio/projects/{project_id}',
      tags: ['studio'],
      summary: 'Update Studio Project',
      description:
        'Updates the specified Studio project by setting the values of the parameters passed.',
      successDescription: 'Successful Response',
    })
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
        volume_normalization: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'When the Studio project is downloaded, should the returned audio have postprocessing in order to make it compliant with audiobook normalized volume requirements',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    )
    .output(EditProjectResponseModelSchema),
  deleteV1StudioProjectsProjectId: oc
    .route({
      method: 'DELETE',
      path: '/v1/studio/projects/{project_id}',
      tags: ['studio'],
      summary: 'Delete Studio Project',
      description: 'Deletes a Studio project.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.description('The ID of the Studio project.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .output(DeleteProjectResponseModelSchema),
  postV1StudioProjectsProjectIdContent: oc
    .route({
      method: 'POST',
      path: '/v1/studio/projects/{project_id}/content',
      tags: ['studio'],
      summary: 'Update Studio Project Content',
      description: 'Updates Studio project content.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.description('The ID of the Studio project.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .output(EditProjectResponseModelSchema),
  postV1StudioProjectsProjectIdConvert: oc
    .route({
      method: 'POST',
      path: '/v1/studio/projects/{project_id}/convert',
      tags: ['studio'],
      summary: 'Convert Studio Project',
      description: 'Starts conversion of a Studio project and all of its chapters.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.description('The ID of the Studio project.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .output(ConvertProjectResponseModelSchema),
  getV1StudioProjectsProjectIdSnapshots: oc
    .route({
      method: 'GET',
      path: '/v1/studio/projects/{project_id}/snapshots',
      tags: ['studio'],
      summary: 'List Studio Project Snapshots',
      description: 'Retrieves a list of snapshots for a Studio project.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.description('The ID of the Studio project.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .output(ProjectSnapshotsResponseModelSchema),
  getV1StudioProjectsProjectIdSnapshotsProjectSnapshotId: oc
    .route({
      method: 'GET',
      path: '/v1/studio/projects/{project_id}/snapshots/{project_snapshot_id}',
      tags: ['studio'],
      summary: 'Get Project Snapshot',
      description: 'Returns the project snapshot.',
      successDescription: 'Successful Response',
    })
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
    .output(ProjectSnapshotExtendedResponseModelSchema),
  postV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStream: oc
    .route({
      method: 'POST',
      path: '/v1/studio/projects/{project_id}/snapshots/{project_snapshot_id}/stream',
      tags: ['studio'],
      summary: 'Stream Studio Project Audio',
      description: 'Stream the audio from a Studio project snapshot.',
      successDescription: 'Successful Response',
    })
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
        convert_to_mpeg: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description('Whether to convert the audio to mpeg format.'),
          ),
        ),
      }),
    ),
  postV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdArchive: oc
    .route({
      method: 'POST',
      path: '/v1/studio/projects/{project_id}/snapshots/{project_snapshot_id}/archive',
      tags: ['studio'],
      summary: 'Stream Archive With Studio Project Audio',
      description: "Returns a compressed archive of the Studio project's audio.",
      successDescription: 'Streaming archive data',
    })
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
    ),
  getV1StudioProjectsProjectIdChapters: oc
    .route({
      method: 'GET',
      path: '/v1/studio/projects/{project_id}/chapters',
      tags: ['studio'],
      summary: 'List Chapters',
      description: "Returns a list of a Studio project's chapters.",
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.description('The ID of the Studio project.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .output(GetChaptersResponseModelSchema),
  postV1StudioProjectsProjectIdChapters: oc
    .route({
      method: 'POST',
      path: '/v1/studio/projects/{project_id}/chapters',
      tags: ['studio'],
      summary: 'Create Chapter',
      description: 'Creates a new chapter either as blank or from a URL.',
      successDescription: 'Successful Response',
    })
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
    .output(AddChapterResponseModelSchema),
  getV1StudioProjectsProjectIdChaptersChapterId: oc
    .route({
      method: 'GET',
      path: '/v1/studio/projects/{project_id}/chapters/{chapter_id}',
      tags: ['studio'],
      summary: 'Get Chapter',
      description: 'Returns information about a specific chapter.',
      successDescription: 'Successful Response',
    })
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
    .output(ChapterWithContentResponseModelSchema),
  postV1StudioProjectsProjectIdChaptersChapterId: oc
    .route({
      method: 'POST',
      path: '/v1/studio/projects/{project_id}/chapters/{chapter_id}',
      tags: ['studio'],
      summary: 'Update Chapter',
      description: 'Updates a chapter.',
      successDescription: 'Successful Response',
    })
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
    .output(EditChapterResponseModelSchema),
  deleteV1StudioProjectsProjectIdChaptersChapterId: oc
    .route({
      method: 'DELETE',
      path: '/v1/studio/projects/{project_id}/chapters/{chapter_id}',
      tags: ['studio'],
      summary: 'Delete Chapter',
      description: 'Deletes a chapter.',
      successDescription: 'Successful Response',
    })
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
    .output(DeleteChapterResponseModelSchema),
  postV1StudioProjectsProjectIdChaptersChapterIdConvert: oc
    .route({
      method: 'POST',
      path: '/v1/studio/projects/{project_id}/chapters/{chapter_id}/convert',
      tags: ['studio'],
      summary: 'Convert Chapter',
      description: 'Starts conversion of a specific chapter.',
      successDescription: 'Successful Response',
    })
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
    .output(ConvertChapterResponseModelSchema),
  getV1StudioProjectsProjectIdChaptersChapterIdSnapshots: oc
    .route({
      method: 'GET',
      path: '/v1/studio/projects/{project_id}/chapters/{chapter_id}/snapshots',
      tags: ['studio'],
      summary: 'List Chapter Snapshots',
      description:
        'Gets information about all the snapshots of a chapter. Each snapshot can be downloaded as audio. Whenever a chapter is converted a snapshot will automatically be created.',
      successDescription: 'Successful Response',
    })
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
    .output(ChapterSnapshotsResponseModelSchema),
  getV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotId: oc
    .route({
      method: 'GET',
      path: '/v1/studio/projects/{project_id}/chapters/{chapter_id}/snapshots/{chapter_snapshot_id}',
      tags: ['studio'],
      summary: 'Get Chapter Snapshot',
      description: 'Returns the chapter snapshot.',
      successDescription: 'Successful Response',
    })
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
    .output(ChapterSnapshotExtendedResponseModelSchema),
  postV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStream: oc
    .route({
      method: 'POST',
      path: '/v1/studio/projects/{project_id}/chapters/{chapter_id}/snapshots/{chapter_snapshot_id}/stream',
      tags: ['studio'],
      summary: 'Stream Chapter Audio',
      description:
        'Stream the audio from a chapter snapshot. Use `GET /v1/studio/projects/{project_id}/chapters/{chapter_id}/snapshots` to return the snapshots of a chapter.',
      successDescription: 'Streaming audio data',
    })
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
        convert_to_mpeg: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description('Whether to convert the audio to mpeg format.'),
          ),
        ),
      }),
    ),
  getV1StudioProjectsProjectIdMutedTracks: oc
    .route({
      method: 'GET',
      path: '/v1/studio/projects/{project_id}/muted-tracks',
      tags: ['studio'],
      summary: 'Get Project Muted Tracks',
      description: 'Returns a list of chapter IDs that have muted tracks in a project.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.description('The ID of the Studio project.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .output(ProjectMutedTracksResponseModelSchema),
  postV1AudioNative: oc
    .route({
      method: 'POST',
      path: '/v1/audio-native',
      tags: ['audio-native'],
      summary: 'Creates Audio Native Enabled Project.',
      description:
        'Creates Audio Native enabled project, optionally starts conversion and returns project ID and embeddable HTML snippet.',
      successDescription: 'Successful Response',
    })
    .output(AudioNativeCreateProjectResponseModelSchema),
  getV1AudioNativeProjectIdSettings: oc
    .route({
      method: 'GET',
      path: '/v1/audio-native/{project_id}/settings',
      tags: ['audio-native'],
      summary: 'Get Audio Native Project Settings',
      description: 'Get player settings for the specific project.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.description('The ID of the Studio project.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .output(GetAudioNativeProjectSettingsResponseModelSchema),
  postV1AudioNativeProjectIdContent: oc
    .route({
      method: 'POST',
      path: '/v1/audio-native/{project_id}/content',
      tags: ['audio-native'],
      summary: 'Update Audio-Native Project Content',
      description: 'Updates content for the specific AudioNative Project.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.description('The ID of the Studio project.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .output(AudioNativeEditContentResponseModelSchema),
  postV1AudioNativeContent: oc
    .route({
      method: 'POST',
      path: '/v1/audio-native/content',
      tags: ['audio-native'],
      summary: 'Update Audio-Native Content From Url',
      description:
        'Finds an AudioNative project matching the provided URL, extracts content from the URL, updates the project content, and queues it for conversion and auto-publishing.',
      successDescription: 'Successful Response',
    })
    .input(BodyUpdateAudioNativeContentFromURLV1AudioNativeContentPostSchema)
    .output(AudioNativeEditContentResponseModelSchema),
  getV1DubbingProject: oc
    .route({
      method: 'GET',
      path: '/v1/dubbing/project',
      tags: ['Dubbing'],
      summary: 'List Dubbing Projects',
      description:
        'List the dubbing projects in your workspace that you can access, newest first, cursor-paginated. Listed projects carry no `language_ids`; fetch a project, or list its language targets, to see them.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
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
              'Pass the `next_cursor` from a previous response to fetch the page after it. Omit for the first page.',
            ),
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
              '20',
            ),
            v.description(
              'Number of projects per page. Clamped to between 1 and 100 rather than rejected, so a larger value returns a full page.',
            ),
            v.metadata({ default: 20 }),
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
            v.description(
              'Filter to projects in this status: `queued`, `preparing`, `ready`, or `failed`. Omit to return every status.',
            ),
          ),
        ),
        sort_direction: v.optional(
          v.pipe(
            v.optional(v.picklist(['ASCENDING', 'DESCENDING']), 'DESCENDING'),
            v.description('Sort by creation time; newest first by default.'),
          ),
        ),
      }),
    )
    .output(DubbingProjectListResponseSchema),
  postV1DubbingProject: oc
    .route({
      method: 'POST',
      path: '/v1/dubbing/project',
      tags: ['Dubbing'],
      summary: 'Create Dubbing Project',
      description:
        "Create a dubbing project from an uploaded file (`file`) or a source URL (`source_url`).\n\nReturns as soon as the project record exists, before the source has been fetched: the project starts `queued` and reaches `ready` once its source has been transcribed. Add a language target to it for each language you want, or pass `target_language` to queue the first one here.\n\nCreating a project incurs a minimum charge of one language: you are charged for at least one language's dubbing when the project is created, before any output exists. This charge prepays the first language target — the first target you add, or the one queued via `target_language`, consumes it — and each additional language is charged separately.\n\nPreparation can take minutes on a long source, so we recommend passing `webhook_ids` to be notified when the project turns `ready` or `failed`, rather than polling for it.",
      successStatus: 201,
      successDescription: 'Successful Response',
    })
    .output(DubbingProjectResponseSchema),
  getV1DubbingProjectProjectId: oc
    .route({
      method: 'GET',
      path: '/v1/dubbing/project/{project_id}',
      tags: ['Dubbing'],
      summary: 'Get Dubbing Project',
      description:
        'Full project detail, including the IDs of every language target under it. To follow a project to `ready`, we recommend a `webhook_ids` subscription rather than polling this endpoint.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.description('Identifier of the dubbing project to fetch.'),
        ),
      }),
    )
    .output(DubbingProjectResponseSchema),
  deleteV1DubbingProjectProjectId: oc
    .route({
      method: 'DELETE',
      path: '/v1/dubbing/project/{project_id}',
      tags: ['Dubbing'],
      summary: 'Delete Dubbing Project',
      description:
        'Delete a project, every language target under it, and their stored media and outputs. This cannot be undone, and a dub already running is still billed.',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.description('Identifier of the dubbing project to delete.'),
        ),
      }),
    ),
  getV1DubbingProjectProjectIdLanguage: oc
    .route({
      method: 'GET',
      path: '/v1/dubbing/project/{project_id}/language',
      tags: ['Dubbing'],
      summary: 'List Dubbing Language Targets',
      description:
        "List a project's language targets, cursor-paginated, each with signed output URLs once it has produced an output.",
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.description('Identifier of the parent dubbing project.')),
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
              'Pass the `next_cursor` from a previous response to fetch the page after it. Omit for the first page.',
            ),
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
              '20',
            ),
            v.description(
              'Number of language targets per page. Clamped to between 1 and 100 rather than rejected, so a larger value returns a full page.',
            ),
            v.metadata({ default: 20 }),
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
            v.description(
              'Filter to targets in this status: `queued`, `processing`, `completed`, `stale`, or `failed`. Omit to return every status.',
            ),
          ),
        ),
      }),
    )
    .output(DubbingLanguageListResponseSchema),
  postV1DubbingProjectProjectIdLanguage: oc
    .route({
      method: 'POST',
      path: '/v1/dubbing/project/{project_id}/language',
      tags: ['Dubbing'],
      summary: 'Create Dubbing Language Target',
      description:
        "Add a language to dub a project into, and queue the dub.\n\nThis is the call that produces dubbed audio, and it is billed per generation. The target is created `queued` and starts as soon as the project is `ready`, so it can be added at any point after the project is created. It inherits the project's dubbing model and cannot pick another.\n\nA project created with `webhook_ids` sends a `dubbing_language_completed` event carrying the output download URLs, so we recommend subscribing rather than polling this target to completion.",
      successStatus: 201,
      successDescription: 'Successful Response',
    })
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
    .output(DubbingLanguageResponseSchema),
  getV1DubbingProjectProjectIdLanguageLanguageId: oc
    .route({
      method: 'GET',
      path: '/v1/dubbing/project/{project_id}/language/{language_id}',
      tags: ['Dubbing'],
      summary: 'Get Dubbing Language Target',
      description:
        "Full language-target detail. Once the target reports `completed`, `outputs` carries the signed download URLs. To learn when that happens, we recommend the project's `webhook_ids` subscription rather than polling this endpoint; fetch here when a delivered URL has expired, or to reconcile after an edit.",
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.description('Identifier of the parent dubbing project.')),
        language_id: v.pipe(
          v.string(),
          v.description('Identifier of the language target to fetch.'),
        ),
      }),
    )
    .output(DubbingLanguageResponseSchema),
  deleteV1DubbingProjectProjectIdLanguageLanguageId: oc
    .route({
      method: 'DELETE',
      path: '/v1/dubbing/project/{project_id}/language/{language_id}',
      tags: ['Dubbing'],
      summary: 'Delete Dubbing Language Target',
      description:
        'Delete a language target and its outputs, leaving the project and its other languages intact. This cannot be undone, and a dub already running is still billed.',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.description('Identifier of the parent dubbing project.')),
        language_id: v.pipe(
          v.string(),
          v.description('Identifier of the language target to delete.'),
        ),
      }),
    ),
  getV1DubbingProjectProjectIdTranscript: oc
    .route({
      method: 'GET',
      path: '/v1/dubbing/project/{project_id}/transcript',
      tags: ['Dubbing'],
      summary: 'Get Dubbing Transcript',
      description:
        "The project's source transcript, as editable segments. Available once the project is `ready`.",
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.description('Identifier of the dubbing project.')),
      }),
    )
    .output(DubbingSourceTranscriptResponseSchema),
  deleteV1DubbingProjectProjectIdTranscriptSegmentSegmentId: oc
    .route({
      method: 'DELETE',
      path: '/v1/dubbing/project/{project_id}/transcript/segment/{segment_id}',
      tags: ['Dubbing'],
      summary: 'Delete Dubbing Transcript Segment',
      description:
        "Enterprise only. Remove a source segment from the transcript so it is no longer dubbed. Bumps the project's `revision`, discards the affected translations in every language target, and marks any target that had already completed `stale`. No audio changes until you regenerate a target.",
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.description('Identifier of the dubbing project.')),
        segment_id: v.pipe(v.string(), v.description('Identifier of the segment to remove.')),
      }),
    )
    .output(DubbingTranscriptRevisionResponseSchema),
  patchV1DubbingProjectProjectIdTranscriptSegmentSegmentId: oc
    .route({
      method: 'PATCH',
      path: '/v1/dubbing/project/{project_id}/transcript/segment/{segment_id}',
      tags: ['Dubbing'],
      summary: 'Update Dubbing Transcript Segment',
      description:
        "Enterprise only. Edit a source segment's text, speaker, or timing. Omitted fields are left unchanged. Bumps the project's `revision`, discards the affected translations in every language target, and marks any target that had already completed `stale`. No audio changes until you regenerate a target.",
      successDescription: 'Successful Response',
    })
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
    .output(DubbingSourceSegmentUpdateResponseSchema),
  patchV1DubbingProjectProjectIdTranscriptSegments: oc
    .route({
      method: 'PATCH',
      path: '/v1/dubbing/project/{project_id}/transcript/segments',
      tags: ['Dubbing'],
      summary: 'Update Dubbing Transcript Segments',
      description:
        "Enterprise only. Edit several source segments' text, speaker, or timing in one atomic request: every edit applies or none does. Bumps the project's `revision`, discards the affected translations in every language target, and marks any target that had already completed `stale`. No audio changes until you regenerate a target.",
      successDescription: 'Successful Response',
    })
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
    .output(DubbingBulkSourceSegmentUpdateResponseSchema),
  postV1DubbingProjectProjectIdTranscriptSegment: oc
    .route({
      method: 'POST',
      path: '/v1/dubbing/project/{project_id}/transcript/segment',
      tags: ['Dubbing'],
      summary: 'Add Dubbing Transcript Segment',
      description:
        "Enterprise only. Add a new source segment to the transcript. Its span must lie within the source media, last between 0.1 and 25 seconds, and not overlap another segment by the same speaker. Bumps the project's `revision`, discards the affected translations in every language target, and marks any target that had already completed `stale`. No audio changes until you regenerate a target.",
      successStatus: 201,
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.description('Identifier of the dubbing project.')),
        text: v.pipe(v.string(), v.description('The text of the new segment.')),
        speaker_id: v.pipe(v.string(), v.description("Identifier of the segment's speaker.")),
        start_s: v.pipe(v.number(), v.description('Start time of the segment, in seconds.')),
        end_s: v.pipe(v.number(), v.description('End time of the segment, in seconds.')),
      }),
    )
    .output(DubbingSourceSegmentUpdateResponseSchema),
  getV1DubbingProjectProjectIdLanguageLanguageIdTranscript: oc
    .route({
      method: 'GET',
      path: '/v1/dubbing/project/{project_id}/language/{language_id}/transcript',
      tags: ['Dubbing'],
      summary: 'Get Dubbing Target Transcript',
      description:
        "A language target's transcript: source segments with their translations. Available once the target has produced an output. Returns a conflict while the target is still on its first dub, since it has no translations to return yet.",
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.description('Identifier of the dubbing project.')),
        language_id: v.pipe(v.string(), v.description('Identifier of the language target.')),
      }),
    )
    .output(DubbingTargetTranscriptResponseSchema),
  patchV1DubbingProjectProjectIdLanguageLanguageIdTranscriptSegmentSegmentId: oc
    .route({
      method: 'PATCH',
      path: '/v1/dubbing/project/{project_id}/language/{language_id}/transcript/segment/{segment_id}',
      tags: ['Dubbing'],
      summary: 'Update Dubbing Target Transcript Segment',
      description:
        "Enterprise only. Edit a segment's translation for a language target. Omitted fields are left unchanged; an explicit null clears the field. Bumps the target's `revision` and marks it `stale` if it had already completed. The source transcript and the project's other languages are untouched, and no audio changes until you regenerate the target.",
      successDescription: 'Successful Response',
    })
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
    .output(DubbingTargetSegmentUpdateResponseSchema),
  patchV1DubbingProjectProjectIdLanguageLanguageIdTranscriptSegments: oc
    .route({
      method: 'PATCH',
      path: '/v1/dubbing/project/{project_id}/language/{language_id}/transcript/segments',
      tags: ['Dubbing'],
      summary: 'Update Dubbing Target Transcript Segments',
      description:
        "Enterprise only. Edit several segments' translations for a language target in one atomic request: every edit applies or none does. Bumps the target's `revision` and marks it `stale` if it had already completed. The source transcript and the project's other languages are untouched, and no audio changes until you regenerate the target.",
      successDescription: 'Successful Response',
    })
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
    .output(DubbingBulkTargetSegmentUpdateResponseSchema),
  postV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegenerate: oc
    .route({
      method: 'POST',
      path: '/v1/dubbing/project/{project_id}/language/{language_id}/transcript/regenerate',
      tags: ['Dubbing'],
      summary: 'Regenerate Dubbing Target',
      description:
        "Enterprise only. Re-dub a target from its edited transcript, re-synthesizing only the edited regions (charged like a generation, less the free-regeneration allowance). Accepted asynchronously: the target returns to `processing` and sends a `dubbing_language_completed` event to the project's `webhook_ids` when the re-dub lands, carrying the new output URLs. Returns a conflict when the target has no edits to apply — nothing is dispatched and nothing is charged.",
      successStatus: 202,
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.description('Identifier of the dubbing project.')),
        language_id: v.pipe(v.string(), v.description('Identifier of the language target.')),
      }),
    )
    .output(DubbingRegenerateResponseSchema),
  getV1DubbingResourceDubbingId: oc
    .route({
      method: 'GET',
      path: '/v1/dubbing/resource/{dubbing_id}',
      tags: ['dubbing', 'dubbing', 'resource', 'segment', 'enterprise'],
      summary: 'Get The Dubbing Resource For An Id.',
      description:
        "Given a dubbing ID generated from the '/v1/dubbing' endpoint with studio enabled, returns the dubbing resource.",
      deprecated: true,
      successDescription: 'Successful Response',
    })
    .input(
      v.object({ dubbing_id: v.pipe(v.string(), v.description('ID of the dubbing project.')) }),
    )
    .output(DubbingResourceSchema),
  postV1DubbingResourceDubbingIdLanguage: oc
    .route({
      method: 'POST',
      path: '/v1/dubbing/resource/{dubbing_id}/language',
      tags: ['dubbing', 'dubbing', 'resource', 'segment', 'enterprise'],
      summary: 'Add A Language To The Resource',
      description:
        'Adds the given ElevenLab Turbo V2/V2.5 language code to the resource. Does not automatically generate transcripts/translations/audio.',
      deprecated: true,
      successStatus: 201,
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        dubbing_id: v.pipe(v.string(), v.description('ID of the dubbing project.')),
        language: v.pipe(v.union([v.string(), v.null()]), v.description('The Target language.')),
      }),
    )
    .output(LanguageAddedResponseSchema),
  postV1DubbingResourceDubbingIdSpeakerSpeakerIdSegment: oc
    .route({
      method: 'POST',
      path: '/v1/dubbing/resource/{dubbing_id}/speaker/{speaker_id}/segment',
      tags: ['dubbing', 'dubbing', 'resource', 'segment', 'enterprise'],
      summary: 'Create A Segment For The Speaker',
      description:
        'Creates a new segment in dubbing resource with a start and end time for the speaker in every available language. Does not automatically generate transcripts/translations/audio.',
      deprecated: true,
      successStatus: 201,
      successDescription: 'Successful Response',
    })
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
    .output(SegmentCreateResponseSchema),
  patchV1DubbingResourceDubbingIdSegmentSegmentIdLanguage: oc
    .route({
      method: 'PATCH',
      path: '/v1/dubbing/resource/{dubbing_id}/segment/{segment_id}/{language}',
      tags: ['dubbing', 'dubbing', 'resource', 'segment', 'enterprise'],
      summary: 'Modify A Single Segment',
      description:
        'Modifies a single segment with new text and/or start/end times. Will update the values for only a specific language of a segment. Does not automatically regenerate the dub.',
      deprecated: true,
      successDescription: 'Successful Response',
    })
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
    .output(SegmentUpdateResponseSchema),
  postV1DubbingResourceDubbingIdMigrateSegments: oc
    .route({
      method: 'POST',
      path: '/v1/dubbing/resource/{dubbing_id}/migrate-segments',
      tags: ['dubbing', 'dubbing', 'resource', 'segment', 'enterprise'],
      summary: 'Move Segments Between Speakers',
      description: 'Change the attribution of one or more segments to a different speaker.',
      deprecated: true,
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        dubbing_id: v.pipe(v.string(), v.description('ID of the dubbing project.')),
        segment_ids: v.array(v.string()),
        speaker_id: v.string(),
      }),
    )
    .output(SegmentMigrationResponseSchema),
  deleteV1DubbingResourceDubbingIdSegmentSegmentId: oc
    .route({
      method: 'DELETE',
      path: '/v1/dubbing/resource/{dubbing_id}/segment/{segment_id}',
      tags: ['dubbing', 'dubbing', 'resource', 'segment', 'enterprise'],
      summary: 'Deletes A Single Segment',
      description: 'Deletes a single segment from the dubbing.',
      deprecated: true,
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        dubbing_id: v.pipe(v.string(), v.description('ID of the dubbing project.')),
        segment_id: v.pipe(v.string(), v.description('ID of the segment')),
      }),
    )
    .output(SegmentDeleteResponseSchema),
  postV1DubbingResourceDubbingIdTranscribe: oc
    .route({
      method: 'POST',
      path: '/v1/dubbing/resource/{dubbing_id}/transcribe',
      tags: ['dubbing', 'dubbing', 'resource', 'segment', 'enterprise'],
      summary: 'Transcribes Segments',
      description:
        'Regenerate the transcriptions for the specified segments. Does not automatically regenerate translations or dubs.',
      deprecated: true,
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        dubbing_id: v.pipe(v.string(), v.description('ID of the dubbing project.')),
        segments: v.pipe(
          v.array(v.string()),
          v.description('Transcribe this specific list of segments.'),
        ),
      }),
    )
    .output(SegmentTranscriptionResponseSchema),
  postV1DubbingResourceDubbingIdTranslate: oc
    .route({
      method: 'POST',
      path: '/v1/dubbing/resource/{dubbing_id}/translate',
      tags: ['dubbing', 'dubbing', 'resource', 'segment', 'enterprise'],
      summary: 'Translates All Or Some Segments And Languages',
      description:
        'Regenerate the translations for either the entire resource or the specified segments/languages. Will automatically transcribe missing transcriptions. Will not automatically regenerate the dubs.',
      deprecated: true,
      successDescription: 'Successful Response',
    })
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
    .output(SegmentTranslationResponseSchema),
  postV1DubbingResourceDubbingIdDub: oc
    .route({
      method: 'POST',
      path: '/v1/dubbing/resource/{dubbing_id}/dub',
      tags: ['dubbing', 'dubbing', 'resource', 'segment', 'enterprise'],
      summary: 'Dubs All Or Some Segments And Languages',
      description:
        'Regenerate the dubs for either the entire resource or the specified segments/languages. Will automatically transcribe and translate any missing transcriptions and translations.',
      deprecated: true,
      successDescription: 'Successful Response',
    })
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
    .output(SegmentDubResponseSchema),
  patchV1DubbingResourceDubbingIdSpeakerSpeakerId: oc
    .route({
      method: 'PATCH',
      path: '/v1/dubbing/resource/{dubbing_id}/speaker/{speaker_id}',
      tags: ['dubbing', 'dubbing', 'resource', 'segment', 'enterprise'],
      summary: 'Update Metadata For A Speaker',
      description:
        'Amend the metadata associated with a speaker, such as their voice. Both voice cloning and using voices from the ElevenLabs library are supported.',
      deprecated: true,
      successDescription: 'Successful Response',
    })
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
    .output(SpeakerUpdatedResponseSchema),
  postV1DubbingResourceDubbingIdSpeaker: oc
    .route({
      method: 'POST',
      path: '/v1/dubbing/resource/{dubbing_id}/speaker',
      tags: ['dubbing', 'dubbing', 'resource', 'segment', 'enterprise'],
      summary: 'Create A New Speaker',
      description:
        'Creates a new speaker in a dubbing resource. The speaker is added to every available language and can optionally be associated with an ElevenLabs voice and voice settings.',
      deprecated: true,
      successDescription: 'Successful Response',
    })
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
    .output(SpeakerCreatedResponseSchema),
  getV1DubbingResourceDubbingIdSpeakerSpeakerIdSimilarVoices: oc
    .route({
      method: 'GET',
      path: '/v1/dubbing/resource/{dubbing_id}/speaker/{speaker_id}/similar-voices',
      tags: ['dubbing', 'dubbing', 'resource', 'segment', 'enterprise'],
      summary: 'Search The Elevenlabs Library For Voices Similar To A Speaker.',
      description:
        'Fetch the top 10 similar voices to a speaker, including the voice IDs, names, descriptions, and, where possible, a sample audio recording.',
      deprecated: true,
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        dubbing_id: v.pipe(v.string(), v.description('ID of the dubbing project.')),
        speaker_id: v.pipe(v.string(), v.description('ID of the speaker.')),
      }),
    )
    .output(SimilarVoicesForSpeakerResponseSchema),
  postV1DubbingResourceDubbingIdRenderLanguage: oc
    .route({
      method: 'POST',
      path: '/v1/dubbing/resource/{dubbing_id}/render/{language}',
      tags: ['dubbing', 'dubbing', 'resource', 'segment', 'enterprise'],
      summary: 'Render Audio Or Video For The Given Language',
      description:
        "Regenerate the output media for a language using the latest Studio state. Please ensure all segments have been dubbed before rendering, otherwise they will be omitted. Renders are generated asynchronously, and to check the status of all renders please use the 'Get Dubbing Resource' endpoint.",
      deprecated: true,
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        dubbing_id: v.pipe(v.string(), v.description('ID of the dubbing project.')),
        language: v.pipe(
          v.string(),
          v.description(
            "The target language code to render, eg. 'es'. To render the source track use 'original'.",
          ),
        ),
        render_type: RenderTypeSchema,
        normalize_volume: v.optional(
          v.pipe(
            v.optional(v.union([v.boolean(), v.null()]), false),
            v.description('Whether to normalize the volume of the rendered audio.'),
          ),
        ),
      }),
    )
    .output(DubbingRenderResponseModelSchema),
  getV1Dubbing: oc
    .route({
      method: 'GET',
      path: '/v1/dubbing',
      tags: ['dubbing', 'dubbing', 'dubbing'],
      summary: 'List Dubs',
      description: 'List the dubs you have access to.',
      deprecated: true,
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '100',
            ),
            v.description(
              'How many dubs to return at maximum. Can not exceed 200, defaults to 100.',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        dubbing_status: v.optional(
          v.pipe(
            v.picklist(['dubbing', 'dubbed', 'failed']),
            v.description('What state the dub is currently in.'),
          ),
        ),
        dubbing_statuses: v.optional(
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
                    v.array(v.picklist(['queued', 'preparing', 'dubbing', 'dubbed', 'failed'])),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Filter by dubbing status.'),
          ),
        ),
        dubbing_models: v.optional(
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
                    v.array(v.picklist(['dubbing_v1', 'dubbing_v2'])),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Filter by dubbing model generation.'),
          ),
        ),
        target_language_codes: v.optional(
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
            v.description('Filter by target language code.'),
          ),
        ),
        creation_sources: v.optional(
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
                    v.array(v.picklist(['flow_node', 'dubbing_ui', 'dubbing_api'])),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Filter by dubbing creation source.'),
          ),
        ),
        filter_by_creator: v.optional(
          v.pipe(
            v.optional(v.picklist(['personal', 'others', 'all']), 'all'),
            v.description(
              'Filters who created the resources being listed, whether it was the user running the request or someone else that shared the resource with them.',
            ),
            v.metadata({ examples: ['all'] }),
          ),
        ),
        order_by: v.optional(
          v.pipe(
            v.optional(v.picklist(['created_at', 'name']), 'created_at'),
            v.description('The field to use for ordering results from this query.'),
          ),
        ),
        order_direction: v.optional(
          v.pipe(
            v.optional(v.picklist(['DESCENDING', 'ASCENDING']), 'DESCENDING'),
            v.description('The order direction to use for results from this query.'),
          ),
        ),
      }),
    )
    .output(DubbingMetadataPageResponseModelSchema),
  postV1Dubbing: oc
    .route({
      method: 'POST',
      path: '/v1/dubbing',
      tags: ['dubbing', 'dubbing', 'dubbing'],
      summary: 'Dub A Video Or An Audio File',
      description: 'Dubs a provided audio or video file into given language.',
      deprecated: true,
      successDescription: 'Successful Response',
    })
    .output(DoDubbingResponseModelSchema),
  getV1DubbingDubbingId: oc
    .route({
      method: 'GET',
      path: '/v1/dubbing/{dubbing_id}',
      tags: ['dubbing', 'dubbing', 'dubbing'],
      summary: 'Get Dubbing',
      description:
        "Returns metadata about a dubbing project, including whether it's still in progress or not",
      deprecated: true,
      successDescription: 'Successful Response',
    })
    .input(
      v.object({ dubbing_id: v.pipe(v.string(), v.description('ID of the dubbing project.')) }),
    )
    .output(DubbingMetadataResponseSchema),
  deleteV1DubbingDubbingId: oc
    .route({
      method: 'DELETE',
      path: '/v1/dubbing/{dubbing_id}',
      tags: ['dubbing', 'dubbing', 'dubbing'],
      summary: 'Delete Dubbing',
      description: 'Deletes a dubbing project.',
      deprecated: true,
      successDescription: 'Successful Response',
    })
    .input(
      v.object({ dubbing_id: v.pipe(v.string(), v.description('ID of the dubbing project.')) }),
    )
    .output(DeleteDubbingResponseModelSchema),
  getV1DubbingDubbingIdAudioLanguageCode: oc
    .route({
      method: 'GET',
      path: '/v1/dubbing/{dubbing_id}/audio/{language_code}',
      tags: ['dubbing', 'dubbing', 'dubbing'],
      summary: 'Get Dubbed File',
      description:
        'Returns dub as a streamed MP3 or MP4 file. If this dub has been edited using Dubbing Studio you need to use the resource render endpoint as this endpoint only returns the original automatic dub result.',
      deprecated: true,
      successDescription: 'The dubbed audio or video file',
    })
    .input(
      v.object({
        dubbing_id: v.pipe(v.string(), v.description('ID of the dubbing project.')),
        language_code: v.pipe(v.string(), v.description('ID of the language.')),
      }),
    ),
  getV1DubbingDubbingIdTranscriptLanguageCode: oc
    .route({
      method: 'GET',
      path: '/v1/dubbing/{dubbing_id}/transcript/{language_code}',
      tags: ['dubbing', 'dubbing', 'dubbing'],
      summary: 'Get Dubbed Transcript',
      description: 'Returns transcript for the dub as an SRT or WEBVTT file.',
      deprecated: true,
      successDescription: 'Successful Response',
    })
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
        format_type: v.optional(
          v.pipe(
            v.optional(v.picklist(['srt', 'webvtt', 'json']), 'srt'),
            v.description(
              "Format to return transcript in. For subtitles use either 'srt' or 'webvtt', and for a full transcript use 'json'. The 'json' format is not yet supported for Dubbing Studio.",
            ),
          ),
        ),
      }),
    )
    .output(v.union([DubbingTranscriptResponseModelSchema, v.string()])),
  getV1DubbingDubbingIdTranscriptsLanguageCodeFormatFormatType: oc
    .route({
      method: 'GET',
      path: '/v1/dubbing/{dubbing_id}/transcripts/{language_code}/format/{format_type}',
      tags: ['dubbing', 'dubbing', 'dubbing'],
      summary: 'Retrieve A Transcript',
      description: 'Fetch the transcript for one of the languages in a dub.',
      deprecated: true,
      successDescription: 'Successful Response',
    })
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
    .output(DubbingTranscriptsResponseModelSchema),
  getV1Models: oc
    .route({
      method: 'GET',
      path: '/v1/models',
      tags: ['models'],
      summary: 'Get Models',
      description: 'Gets a list of available models.',
      successDescription: 'Successful Response',
    })
    .output(v.array(ModelResponseModelSchema)),
  postV1ContentProvenanceWatermark: oc
    .route({
      method: 'POST',
      path: '/v1/content-provenance/watermark',
      tags: ['content-provenance'],
      summary: 'Check Watermark',
      description:
        'Check an audio file for an embedded ElevenLabs watermark. This endpoint is in beta and may change.',
      successDescription: 'Successful Response',
    })
    .output(WatermarkCheckSchema),
  postV1SimilarVoices: oc
    .route({
      method: 'POST',
      path: '/v1/similar-voices',
      tags: ['voices'],
      summary: 'Get Similar Library Voices',
      description:
        'Returns a list of shared voices similar to the provided audio sample. If neither similarity_threshold nor top_k is provided, we will apply default values.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        category: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Voice category used for filtering'),
            v.metadata({ examples: ['professional'] }),
          ),
        ),
        gender: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Gender used for filtering'),
            v.metadata({ examples: ['male'] }),
          ),
        ),
        age: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Age used for filtering'),
            v.metadata({ examples: ['young'] }),
          ),
        ),
        use_cases: v.optional(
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
            v.description('Use-case used for filtering'),
            v.metadata({ examples: ['audiobook'] }),
          ),
        ),
        min_notice_period_days: v.optional(
          v.pipe(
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
            v.description(
              'Filter voices with a minimum notice period of the given number of days.',
            ),
            v.metadata({ examples: [30] }),
          ),
        ),
        include_custom_rates: v.optional(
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
            v.description('Include/exclude voices with custom rates'),
            v.metadata({ examples: [true] }),
          ),
        ),
        include_live_moderated: v.optional(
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
            v.description('Include/exclude voices that are live moderated'),
            v.metadata({ examples: [true] }),
          ),
        ),
        owner_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter voices by public owner ID'),
            v.metadata({
              examples: ['7c9fab611d9a0e1fb2e7448a0c294a8804efc2bcc324b0a366a5d5232b7d1532'],
            }),
          ),
        ),
      }),
    )
    .output(GetLibraryVoicesResponseModelSchema),
  getV1SharedVoices: oc
    .route({
      method: 'GET',
      path: '/v1/shared-voices',
      tags: ['voices'],
      summary: 'Get Voices',
      description: 'Retrieves a list of shared voices.',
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
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '30',
            ),
            v.description(
              'How many shared voices to return at maximum. Can not exceed 100, defaults to 30.',
            ),
            v.metadata({ default: 30 }),
          ),
        ),
        category: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Voice category used for filtering'),
            v.metadata({ examples: ['professional'] }),
          ),
        ),
        gender: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Gender used for filtering'),
            v.metadata({ examples: ['male'] }),
          ),
        ),
        age: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Age used for filtering'),
            v.metadata({ examples: ['young'] }),
          ),
        ),
        accent: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Accent used for filtering'),
            v.metadata({ examples: ['american'] }),
          ),
        ),
        language: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Language used for filtering'),
            v.metadata({ examples: ['en'] }),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Locale used for filtering'),
            v.metadata({ examples: ['en-US'] }),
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
            v.description('Search term used for filtering'),
            v.metadata({ examples: ['tiktok'] }),
          ),
        ),
        use_cases: v.optional(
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
            v.description('Use-case used for filtering'),
            v.metadata({ examples: ['audiobook'] }),
          ),
        ),
        descriptives: v.optional(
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
            v.description('Search term used for filtering'),
            v.metadata({ examples: ['tiktok'] }),
          ),
        ),
        featured: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Filter featured voices'),
            v.metadata({ examples: [true] }),
          ),
        ),
        min_notice_period_days: v.optional(
          v.pipe(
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
            v.description(
              'Filter voices with a minimum notice period of the given number of days.',
            ),
            v.metadata({ examples: [30] }),
          ),
        ),
        include_custom_rates: v.optional(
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
            v.description('Include/exclude voices with custom rates'),
            v.metadata({ examples: [true] }),
          ),
        ),
        include_live_moderated: v.optional(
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
            v.description('Include/exclude voices that are live moderated'),
            v.metadata({ examples: [true] }),
          ),
        ),
        reader_app_enabled: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Filter voices that are enabled for the reader app'),
            v.metadata({ examples: [true] }),
          ),
        ),
        owner_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter voices by public owner ID'),
            v.metadata({
              examples: ['7c9fab611d9a0e1fb2e7448a0c294a8804efc2bcc324b0a366a5d5232b7d1532'],
            }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.optional(
              v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
              'created_date',
            ),
            v.description(
              'Sort criteria. Must be one of: created_date, usage_character_count_1y, trending, cloned_by_count.',
            ),
            v.metadata({ examples: ['created_date'] }),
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
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(GetLibraryVoicesResponseModelSchema),
  getV1UsageCharacterStats: oc
    .route({
      method: 'GET',
      path: '/v1/usage/character-stats',
      summary: 'Get Characters Usage Metrics (Deprecated)',
      description:
        '(Deprecated) This endpoint is deprecated. Use /v1/workspace/analytics/query/usage-by-product-over-time instead, which exposes the bucket size as `interval_seconds` (an integer in seconds) rather than `aggregation_interval`. Returns the usage metrics for the current user or the entire workspace they are part of. The response provides a time axis based on the specified aggregation interval (default: day), with usage values for each interval along that axis. Usage is broken down by the selected breakdown type. For example, breakdown type "voice" will return the usage of each voice for each interval along the time axis.',
      deprecated: true,
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        start_unix: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'UTC Unix timestamp for the start of the usage window, in milliseconds. To include the first day of the window, the timestamp should be at 00:00:00 of that day.',
          ),
          v.metadata({ examples: ['1685574000'] }),
        ),
        end_unix: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'UTC Unix timestamp for the end of the usage window, in milliseconds. To include the last day of the window, the timestamp should be at 23:59:59 of that day.',
          ),
          v.metadata({ examples: ['1688165999'] }),
        ),
        include_workspace_metrics: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Whether or not to include the statistics of the entire workspace.'),
          ),
        ),
        breakdown_type: v.optional(
          v.pipe(
            v.optional(BreakdownTypesSchema, 'none'),
            v.description(
              'How to break down the information. Cannot be "user" if include_workspace_metrics is False.',
            ),
          ),
        ),
        aggregation_interval: v.optional(
          v.pipe(
            v.optional(UsageAggregationIntervalSchema, 'day'),
            v.description(
              'How to aggregate usage data over time. Can be "hour", "day", "week", "month", or "cumulative".',
            ),
          ),
        ),
        aggregation_bucket_size: v.optional(
          v.pipe(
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
            v.description(
              'Aggregation bucket size in seconds. Overrides the aggregation interval.',
            ),
          ),
        ),
        metric: v.optional(
          v.pipe(
            v.optional(MetricTypeSchema, 'credits'),
            v.description('Which metric to aggregate.'),
          ),
        ),
      }),
    )
    .output(UsageCharactersResponseModelSchema),
  postV1PronunciationDictionariesAddFromFile: oc
    .route({
      method: 'POST',
      path: '/v1/pronunciation-dictionaries/add-from-file',
      tags: ['Pronunciation Dictionary'],
      summary: 'Add A Pronunciation Dictionary',
      description: 'Creates a new pronunciation dictionary from a lexicon .PLS file',
      successDescription: 'Successful Response',
    })
    .output(AddPronunciationDictionaryResponseModelSchema),
  postV1PronunciationDictionariesAddFromRules: oc
    .route({
      method: 'POST',
      path: '/v1/pronunciation-dictionaries/add-from-rules',
      tags: ['Pronunciation Dictionary'],
      summary: 'Add A Pronunciation Dictionary',
      description: 'Creates a new pronunciation dictionary from provided rules.',
      successDescription: 'Successful Response',
    })
    .input(BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostSchema)
    .output(AddPronunciationDictionaryResponseModelSchema),
  getV1PronunciationDictionariesPronunciationDictionaryId: oc
    .route({
      method: 'GET',
      path: '/v1/pronunciation-dictionaries/{pronunciation_dictionary_id}',
      tags: ['Pronunciation Dictionary'],
      summary: 'Get Metadata For A Pronunciation Dictionary',
      description: 'Get metadata for a pronunciation dictionary',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        pronunciation_dictionary_id: v.pipe(
          v.string(),
          v.description('The id of the pronunciation dictionary'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .output(GetPronunciationDictionaryWithRulesResponseModelSchema),
  patchV1PronunciationDictionariesPronunciationDictionaryId: oc
    .route({
      method: 'PATCH',
      path: '/v1/pronunciation-dictionaries/{pronunciation_dictionary_id}',
      tags: ['Pronunciation Dictionary'],
      summary: 'Update Pronunciation Dictionary',
      description: 'Partially update the pronunciation dictionary without changing the version',
      successDescription: 'Successful Response',
    })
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
    .output(GetPronunciationDictionaryMetadataResponseModelSchema),
  postV1PronunciationDictionariesPronunciationDictionaryIdSetRules: oc
    .route({
      method: 'POST',
      path: '/v1/pronunciation-dictionaries/{pronunciation_dictionary_id}/set-rules',
      tags: ['Pronunciation Dictionary'],
      summary: 'Set Rules On The Pronunciation Dictionary',
      description:
        'Replaces all existing rules on the pronunciation dictionary with the provided ones.',
      successDescription: 'Successfully set rules on the pronunciation dictionary',
    })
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
    .output(PronunciationDictionaryRulesResponseModelSchema),
  postV1PronunciationDictionariesPronunciationDictionaryIdAddRules: oc
    .route({
      method: 'POST',
      path: '/v1/pronunciation-dictionaries/{pronunciation_dictionary_id}/add-rules',
      tags: ['Pronunciation Dictionary'],
      summary: 'Add Rules To The Pronunciation Dictionary',
      description:
        'Add rules to the pronunciation dictionary. If a rule with the same string_to_replace already exists, it will be replaced.',
      successDescription: 'Successful Response',
    })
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
    .output(PronunciationDictionaryRulesResponseModelSchema),
  postV1PronunciationDictionariesPronunciationDictionaryIdRemoveRules: oc
    .route({
      method: 'POST',
      path: '/v1/pronunciation-dictionaries/{pronunciation_dictionary_id}/remove-rules',
      tags: ['Pronunciation Dictionary'],
      summary: 'Remove Rules From The Pronunciation Dictionary',
      description: 'Remove rules from the pronunciation dictionary',
      successDescription: 'Successful Response',
    })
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
    .output(PronunciationDictionaryRulesResponseModelSchema),
  getV1PronunciationDictionariesDictionaryIdVersionIdDownload: oc
    .route({
      method: 'GET',
      path: '/v1/pronunciation-dictionaries/{dictionary_id}/{version_id}/download',
      tags: ['Pronunciation Dictionary'],
      summary: 'Get A Pls File With A Pronunciation Dictionary Version Rules',
      description: 'Get a PLS file with a pronunciation dictionary version rules',
      successDescription: 'The PLS file containing pronunciation dictionary rules',
    })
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
    ),
  getV1PronunciationDictionaries: oc
    .route({
      method: 'GET',
      path: '/v1/pronunciation-dictionaries',
      tags: ['Pronunciation Dictionary'],
      summary: 'Get Pronunciation Dictionaries',
      description:
        'Get a list of the pronunciation dictionaries you have access to and their metadata',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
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
              '30',
            ),
            v.description(
              'How many pronunciation dictionaries to return at maximum. Can not exceed 100, defaults to 30.',
            ),
            v.metadata({ default: 30 }),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.optional(
              v.union([
                v.picklist(['creation_time_unix', 'name']),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
              'creation_time_unix',
            ),
            v.description("Which field to sort by, one of 'created_at_unix' or 'name'."),
            v.metadata({ examples: ['creation_time_unix'] }),
          ),
        ),
        sort_direction: v.optional(
          v.pipe(
            v.optional(
              v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
              'DESCENDING',
            ),
            v.description("Which direction to sort the voices in. 'ascending' or 'descending'."),
            v.metadata({ examples: ['descending'] }),
          ),
        ),
        include_archived: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description(
              'Whether to include archived pronunciation dictionaries in the response.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    )
    .output(GetPronunciationDictionariesMetadataResponseModelSchema),
  postV1WorkspacesApiKeysDisable: oc
    .route({
      method: 'POST',
      path: '/v1/workspaces/api-keys/disable',
      tags: ['workspace', 'api-key'],
      summary: 'Disable Api Key',
      description:
        'Disable the API key used to authenticate this request. Requires the query parameter `api_key_name=self` as an explicit confirmation.',
      successDescription: 'Successful Response',
    })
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
    .output(v.any()),
  postV1WorkspacesApiKeysThirdPartyDisabling: oc
    .route({
      method: 'POST',
      path: '/v1/workspaces/api-keys/third-party-disabling',
      tags: ['workspace', 'api-key'],
      summary: 'Set Workspace Third-Party Disabling Policy',
      description:
        "Set the workspace-wide Third-Party Disabling policy. When set, it forces, for every API key in the workspace, whether the holder of a key (potentially a third party who found it) may disable it via the self-disable endpoint or when it leaks publicly — overriding each key's own setting. Pass `true` to allow it for all keys, `false` to forbid it for all keys, or `null` to clear the override so per-key values and the plan default apply again. Workspace admins only.",
      successDescription: 'Successful Response',
    })
    .input(
      BodySetWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPostSchema,
    )
    .output(v.any()),
  getV1ServiceAccountsServiceAccountUserIdApiKeys: oc
    .route({
      method: 'GET',
      path: '/v1/service-accounts/{service_account_user_id}/api-keys',
      tags: ['workspace'],
      summary: 'Get Service Account Api Keys Route',
      description: 'Get all API keys for a service account',
      successDescription: 'Successful Response',
    })
    .input(v.object({ service_account_user_id: v.string() }))
    .output(WorkspaceApiKeyListResponseModelSchema),
  postV1ServiceAccountsServiceAccountUserIdApiKeys: oc
    .route({
      method: 'POST',
      path: '/v1/service-accounts/{service_account_user_id}/api-keys',
      tags: ['workspace'],
      summary: 'Create Service Account Api Key',
      description: 'Create a new API key for a service account',
      successDescription: 'Successful Response',
    })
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
    .output(WorkspaceCreateApiKeyResponseModelSchema),
  deleteV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyId: oc
    .route({
      method: 'DELETE',
      path: '/v1/service-accounts/{service_account_user_id}/api-keys/{api_key_id}',
      tags: ['workspace'],
      summary: 'Delete Service Account Api Key',
      description: 'Delete an existing API key for a service account',
      successDescription: 'Successful Response',
    })
    .input(v.object({ service_account_user_id: v.string(), api_key_id: v.string() }))
    .output(v.any()),
  patchV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyId: oc
    .route({
      method: 'PATCH',
      path: '/v1/service-accounts/{service_account_user_id}/api-keys/{api_key_id}',
      tags: ['workspace'],
      summary: 'Edit Service Account Api Key',
      description: 'Update an existing API key for a service account',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        service_account_user_id: v.string(),
        api_key_id: v.string(),
        is_enabled: v.optional(
          v.pipe(
            v.optional(v.union([v.boolean(), v.literal('no_update')]), 'no_update'),
            v.description('Whether to enable or disable the API key.'),
          ),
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
        permissions: v.optional(
          v.pipe(
            v.optional(
              v.union([v.array(PermissionTypeSchema), v.picklist(['all', 'no_update'])]),
              'no_update',
            ),
            v.description('The permissions of the XI API.'),
          ),
        ),
        character_limit: v.optional(
          v.pipe(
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
        ),
        allowed_ips: v.optional(
          v.pipe(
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
        ),
        third_party_disable_allowed: v.optional(
          v.pipe(
            v.optional(v.union([v.boolean(), v.picklist(['clear', 'no_update'])]), 'no_update'),
            v.description(
              'Whether the holder of this key may disable it via the self-disable endpoint. On create, omit or pass null to use the workspace\'s default (enabled for non-Enterprise plans, disabled for Enterprise plans). On update, omit to leave it unchanged, or pass "clear" to reset it to the workspace default. Only honored for workspaces with self-disable access enabled.',
            ),
          ),
        ),
        tts_concurrency_limit: v.optional(
          v.pipe(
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
        ),
        dubbing_concurrency_limit: v.optional(
          v.pipe(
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
        ),
        music_concurrency_limit: v.optional(
          v.pipe(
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
        ),
        expires_at_unix: v.optional(
          v.pipe(
            v.optional(
              v.union([v.pipe(v.number(), v.integer()), v.picklist(['clear', 'no_update'])]),
              'no_update',
            ),
            v.description(
              'Unix timestamp (in seconds) after which this API key stops working. When set, it must be at least 15 minutes and at most 90 days in the future. On create, omit or pass null for a key that never expires. On update, omit to leave it unchanged, or pass "clear" to remove the expiry (never expires). A workspace may disallow never-expiring keys, or allow them only on service account API keys; creating one or clearing an expiry then fails.',
            ),
            v.metadata({ examples: [1735689600] }),
          ),
        ),
      }),
    )
    .output(v.any()),
  postV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdDisable: oc
    .route({
      method: 'POST',
      path: '/v1/service-accounts/{service_account_user_id}/api-keys/{api_key_id}/disable',
      tags: ['workspace'],
      summary: 'Disable Service Account Api Key',
      description:
        'Disable an existing API key for a service account without changing its other settings. This stays available after a workspace downgrades off a plan that includes service accounts. Turning the key back on still requires that plan.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ service_account_user_id: v.string(), api_key_id: v.string() }))
    .output(v.any()),
  getV1WorkspaceAuditLogs: oc
    .route({
      method: 'GET',
      path: '/v1/workspace/audit-logs',
      tags: ['workspace'],
      summary: 'Get Workspace Audit Logs',
      description:
        'Returns the audit log for the workspace. Requires enterprise tier and the audit_log_read permission.',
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
              '50',
            ),
            v.description('Maximum number of entries per page'),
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
            v.description('Cursor for the next page (from previous response)'),
          ),
        ),
        time_from_unix_ms: v.optional(
          v.pipe(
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
            v.description('Only include entries at or after this time (ms since epoch)'),
          ),
        ),
        time_to_unix_ms: v.optional(
          v.pipe(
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
            v.description('Only include entries at or before this time (ms since epoch)'),
          ),
        ),
        actor_uid: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter by actor user ID'),
          ),
        ),
        class_name: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  AuditClassNameSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Filter by OCSF event class name'),
          ),
        ),
        activity_name: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  AuditActivityNameSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Filter by audit activity name'),
          ),
        ),
      }),
    )
    .output(WorkspaceAuditLogsPageResponseSchema),
  getV1WorkspaceAuthConnections: oc
    .route({
      method: 'GET',
      path: '/v1/workspace/auth-connections',
      tags: ['workspace'],
      summary: 'Get Workspace Auth Connections',
      description: 'Get all auth connections for the workspace',
      successDescription: 'Successful Response',
    })
    .output(ListAuthConnectionsResponseSchema),
  postV1WorkspaceAuthConnections: oc
    .route({
      method: 'POST',
      path: '/v1/workspace/auth-connections',
      tags: ['workspace'],
      summary: 'Create Workspace Auth Connection',
      description: 'Create a new OAuth2 auth connection for the workspace',
      successDescription: 'Successful Response',
    })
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
    ),
  deleteV1WorkspaceAuthConnectionsAuthConnectionId: oc
    .route({
      method: 'DELETE',
      path: '/v1/workspace/auth-connections/{auth_connection_id}',
      tags: ['workspace'],
      summary: 'Delete Workspace Auth Connection',
      description: 'Delete an auth connection',
      successDescription: 'Successful Response',
    })
    .input(v.object({ auth_connection_id: v.string() }))
    .output(v.any()),
  patchV1WorkspaceAuthConnectionsAuthConnectionId: oc
    .route({
      method: 'PATCH',
      path: '/v1/workspace/auth-connections/{auth_connection_id}',
      tags: ['workspace'],
      summary: 'Update Workspace Auth Connection',
      description: 'Update an auth connection',
      successDescription: 'Successful Response',
    })
    .input(v.object({ auth_connection_id: v.string() }))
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
    ),
  getV1ServiceAccounts: oc
    .route({
      method: 'GET',
      path: '/v1/service-accounts',
      tags: ['workspace'],
      summary: 'Get Workspace Service Accounts',
      description: 'List all service accounts in the workspace',
      successDescription: 'Successful Response',
    })
    .output(WorkspaceServiceAccountListResponseModelSchema),
  postV1ServiceAccounts: oc
    .route({
      method: 'POST',
      path: '/v1/service-accounts',
      tags: ['workspace'],
      summary: 'Create Service Account',
      description:
        'Create a new service account in the workspace. By default, a workspace can have up to 20 service accounts. Enterprise customers may request an increase to this limit.',
      successDescription: 'Successful Response',
    })
    .input(BodyCreateServiceAccountV1ServiceAccountsPostSchema)
    .output(WorkspaceCreateServiceAccountResponseModelSchema),
  getV1WorkspaceGroups: oc
    .route({
      method: 'GET',
      path: '/v1/workspace/groups',
      tags: ['workspace'],
      summary: 'Get All Groups',
      description: 'Get all groups in the workspace',
      successDescription: 'Successful Response',
    })
    .output(v.record(v.string(), WorkspaceGroupResponseModelSchema)),
  getV1WorkspaceGroupsSearch: oc
    .route({
      method: 'GET',
      path: '/v1/workspace/groups/search',
      tags: ['workspace'],
      summary: 'Search User Groups',
      description:
        'Searches for user groups in the workspace. Multiple or no groups may be returned.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ name: v.pipe(v.string(), v.description('Name of the target group.')) }))
    .output(v.array(WorkspaceGroupByNameResponseModelSchema)),
  putV1WorkspaceGroupsGroupIdUsageLimit: oc
    .route({
      method: 'PUT',
      path: '/v1/workspace/groups/{group_id}/usage-limit',
      tags: ['workspace'],
      summary: 'Update Billing Group Usage Limit',
      description:
        'Sets the monthly credit usage limit of a billing group, or removes it with `unlimited`. Requires admin access.',
      successDescription: 'Successful Response',
    })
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
    .output(UpdateWorkspaceGroupUsageLimitResponseModelSchema),
  postV1WorkspaceGroupsGroupIdMembersRemove: oc
    .route({
      method: 'POST',
      path: '/v1/workspace/groups/{group_id}/members/remove',
      tags: ['workspace'],
      summary: 'Delete Member From User Group',
      description:
        'Removes a member from the specified group. Requires `group_members_manage` permission.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        group_id: v.pipe(v.string(), v.description('The ID of the target group.')),
        email: v.pipe(v.string(), v.description('The email of the target workspace member.')),
      }),
    )
    .output(DeleteWorkspaceGroupMemberResponseModelSchema),
  postV1WorkspaceGroupsGroupIdMembers: oc
    .route({
      method: 'POST',
      path: '/v1/workspace/groups/{group_id}/members',
      tags: ['workspace'],
      summary: 'Add Member To User Group',
      description:
        'Adds a member of your workspace to the specified group. Requires `group_members_manage` permission.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        group_id: v.pipe(v.string(), v.description('The ID of the target group.')),
        email: v.pipe(v.string(), v.description('The email of the target workspace member.')),
      }),
    )
    .output(AddWorkspaceGroupMemberResponseModelSchema),
  postV1WorkspaceInvitesAdd: oc
    .route({
      method: 'POST',
      path: '/v1/workspace/invites/add',
      tags: ['workspace'],
      summary: 'Invite User',
      description:
        "Sends an email invitation to join your workspace to the provided email. If the user doesn't have an account they will be prompted to create one. If the user accepts this invite they will be added as a user to your workspace and your subscription using one of your seats. This endpoint may only be called by workspace members with the WORKSPACE_MEMBERS_INVITE permission. If the user is already in the workspace a 400 error will be returned.",
      successDescription: 'Successful Response',
    })
    .input(BodyInviteUserV1WorkspaceInvitesAddPostSchema)
    .output(AddWorkspaceInviteResponseModelSchema),
  postV1WorkspaceInvitesAddBulk: oc
    .route({
      method: 'POST',
      path: '/v1/workspace/invites/add-bulk',
      tags: ['workspace'],
      summary: 'Invite Multiple Users',
      description:
        "Sends email invitations to join your workspace to the provided emails. Requires all email addresses to be part of a verified domain. If the users don't have an account they will be prompted to create one. If the users accept these invites they will be added as users to your workspace and your subscription using one of your seats. This endpoint may only be called by workspace members with the WORKSPACE_MEMBERS_INVITE permission.",
      successDescription: 'Successful Response',
    })
    .input(BodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPostSchema)
    .output(AddWorkspaceInviteResponseModelSchema),
  deleteV1WorkspaceInvites: oc
    .route({
      method: 'DELETE',
      path: '/v1/workspace/invites',
      tags: ['workspace'],
      summary: 'Delete Existing Invitation',
      description:
        "Invalidates an existing email invitation. The invitation will still show up in the inbox it has been delivered to, but activating it to join the workspace won't work. This endpoint may only be called by workspace members with the WORKSPACE_MEMBERS_INVITE permission.",
      successDescription: 'Successful Response',
    })
    .input(BodyDeleteExistingInvitationV1WorkspaceInvitesDeleteSchema)
    .output(DeleteWorkspaceInviteResponseModelSchema),
  getV1WorkspaceMembers: oc
    .route({
      method: 'GET',
      path: '/v1/workspace/members',
      tags: ['workspace'],
      summary: 'Get Workspace Members',
      description:
        'Gets a list of all members of the workspace, including locked members. Service accounts are excluded. Requires the workspace_members_read permission.',
      successDescription: 'Successful Response',
    })
    .output(v.array(WorkspaceMemberResponseModelSchema)),
  postV1WorkspaceMembers: oc
    .route({
      method: 'POST',
      path: '/v1/workspace/members',
      tags: ['workspace'],
      summary: 'Update Member',
      description:
        'Updates attributes of a workspace member. Apart from the email identifier, all parameters will remain unchanged unless specified. This endpoint may only be called by workspace administrators.',
      successDescription: 'Successful Response',
    })
    .input(BodyUpdateMemberV1WorkspaceMembersPostSchema)
    .output(UpdateWorkspaceMemberResponseModelSchema),
  getV1WorkspaceMembersUserIdUsageLimit: oc
    .route({
      method: 'GET',
      path: '/v1/workspace/members/{user_id}/usage-limit',
      tags: ['workspace'],
      summary: 'Get Member Usage Limit',
      description:
        'Returns the monthly credit usage limit of a workspace member or service account. Limited to workspace administrators and to service accounts with the `usage_limits_manage` workspace permission.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ user_id: v.pipe(v.string(), v.description('User ID of the target user.')) }))
    .output(GetMemberUsageLimitResponseModelSchema),
  putV1WorkspaceMembersUserIdUsageLimit: oc
    .route({
      method: 'PUT',
      path: '/v1/workspace/members/{user_id}/usage-limit',
      tags: ['workspace'],
      summary: 'Update Member Usage Limit',
      description:
        'Sets or clears the monthly credit usage limit of a workspace member or service account. Limited to workspace administrators and to service accounts with the `usage_limits_manage` workspace permission.',
      successDescription: 'Successful Response',
    })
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
    .output(UpdateMemberUsageLimitResponseModelSchema),
  getV1WorkspaceResourcesResourceId: oc
    .route({
      method: 'GET',
      path: '/v1/workspace/resources/{resource_id}',
      tags: ['workspace'],
      summary: 'Get Resource',
      description: 'Gets the metadata of a resource by ID.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        resource_id: v.pipe(v.string(), v.description('The ID of the target resource.')),
        resource_type: v.pipe(
          WorkspaceResourceTypeSchema,
          v.description('Resource type of the target resource.'),
        ),
      }),
    )
    .output(ResourceMetadataResponseModelSchema),
  postV1WorkspaceResourcesResourceIdShare: oc
    .route({
      method: 'POST',
      path: '/v1/workspace/resources/{resource_id}/share',
      tags: ['workspace'],
      summary: 'Share Workspace Resource',
      description:
        "Grants a role (one of 'admin', 'editor', 'commenter', or 'viewer') on a workspace resource to a user, group, or workspace (service account) API key. This overrides any existing role the target has on the resource. To target a user or service account, pass only the user email; the user must be in your workspace. To target a group, pass only the group id. To target a workspace (service account) API key, pass the api key id; the resource will be shared with the service account associated with that key. You must have admin access to the resource to share it.",
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        resource_id: v.pipe(v.string(), v.description('The ID of the target resource.')),
        role: v.pipe(
          v.picklist(['admin', 'editor', 'commenter', 'viewer']),
          v.description(
            "Role to grant to the target: one of 'admin', 'editor', 'commenter', or 'viewer'.",
          ),
        ),
        resource_type: WorkspaceResourceTypeSchema,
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
    .output(v.any()),
  postV1WorkspaceResourcesResourceIdUnshare: oc
    .route({
      method: 'POST',
      path: '/v1/workspace/resources/{resource_id}/unshare',
      tags: ['workspace'],
      summary: 'Unshare Workspace Resource',
      description:
        'Removes any existing role on a workspace resource from a user, group, or workspace (service account) API key. To target a user or service account, pass only the user email; the user must be in your workspace. To target a group, pass only the group id. To target a workspace (service account) API key, pass the api key id; the resource will be unshared from the service account associated with that key. You must have admin access to the resource to unshare it. You cannot remove permissions from the user who created the resource.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        resource_id: v.pipe(v.string(), v.description('The ID of the target resource.')),
        resource_type: WorkspaceResourceTypeSchema,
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
    .output(v.any()),
  getV1WorkspaceWebhooks: oc
    .route({
      method: 'GET',
      path: '/v1/workspace/webhooks',
      tags: ['workspace'],
      summary: 'List Workspace Webhooks',
      description: 'List all webhooks for a workspace',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        include_usages: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Whether to include active usages of the webhook, only usable by admins'),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    )
    .output(WorkspaceWebhookListResponseModelSchema),
  postV1WorkspaceWebhooks: oc
    .route({
      method: 'POST',
      path: '/v1/workspace/webhooks',
      tags: ['workspace'],
      summary: 'Create Workspace Webhook',
      description: 'Create a new webhook for the workspace with the specified authentication type.',
      successDescription: 'Successful Response',
    })
    .input(BodyCreateWorkspaceWebhookV1WorkspaceWebhooksPostSchema)
    .output(WorkspaceCreateWebhookResponseModelSchema),
  deleteV1WorkspaceWebhooksWebhookId: oc
    .route({
      method: 'DELETE',
      path: '/v1/workspace/webhooks/{webhook_id}',
      tags: ['workspace'],
      summary: 'Delete Workspace Webhook',
      description: 'Delete the specified workspace webhook',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        webhook_id: v.pipe(
          v.string(),
          v.description('The unique ID for the webhook'),
          v.metadata({ examples: ['G007vmtq9uWYl7SUW9zGS8GZZa1K'] }),
        ),
      }),
    )
    .output(DeleteWorkspaceWebhookResponseModelSchema),
  patchV1WorkspaceWebhooksWebhookId: oc
    .route({
      method: 'PATCH',
      path: '/v1/workspace/webhooks/{webhook_id}',
      tags: ['workspace'],
      summary: 'Update Workspace Webhook',
      description: 'Update the specified workspace webhook',
      successDescription: 'Successful Response',
    })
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
    .output(PatchWorkspaceWebhookResponseModelSchema),
  postV1MusicVideoToMusic: oc
    .route({
      method: 'POST',
      path: '/v1/music/video-to-music',
      tags: ['video-to-music'],
      summary: 'Video To Music',
      description:
        'Generate background music from one or more video files. Videos are combined in order. Optional description and style tags influence the generated music.',
      successDescription:
        'Generated audio file matching the video. Content-Type and file extension depend on the output_format parameter (default mp3).',
    })
    .input(
      v.object({
        output_format: v.optional(
          v.pipe(
            v.optional(AllowedOutputFormatsSchema, 'mp3_44100_128'),
            v.description(
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
            ),
          ),
        ),
        enable_logging: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description(
              'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
            ),
          ),
        ),
      }),
    ),
  postV1SpeechToText: oc
    .route({
      method: 'POST',
      path: '/v1/speech-to-text',
      tags: ['speech-to-text'],
      summary: 'Speech To Text',
      description:
        "Transcribe an audio or video file. If webhook is set to true, the request will be processed asynchronously and results sent to configured webhooks. When use_multi_channel is true and the provided audio has multiple channels, a 'transcripts' object with separate transcripts for each channel is returned; set multichannel_output_style='combined' to instead receive a single transcript with all channels merged and sorted by time. Otherwise, returns a single transcript. The optional webhook_metadata parameter allows you to attach custom data that will be included in webhook responses for request correlation and tracking.",
      successDescription: 'Synchronous transcription result',
    })
    .input(
      v.object({
        token: v.optional(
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
              'A single-use authentication token created via POST /v1/single-use-token/batch_scribe. This token can only be used once and expires after 15 minutes. Alternative to API key or bearer token authentication for frontend clients.',
            ),
          ),
        ),
        enable_logging: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description(
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean log and transcript storage features are unavailable for this request. Zero retention mode may only be used by enterprise customers.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.union([SpeechToTextChunkResponseModelSchema, MultichannelSpeechToTextResponseModelSchema]),
    ),
  getV1SpeechToTextTranscriptsTranscriptionId: oc
    .route({
      method: 'GET',
      path: '/v1/speech-to-text/transcripts/{transcription_id}',
      tags: ['speech-to-text'],
      summary: 'Get Transcript By Id',
      description: 'Retrieve a previously generated transcript by its ID.',
      successDescription: 'The transcript data',
    })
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
    ),
  deleteV1SpeechToTextTranscriptsTranscriptionId: oc
    .route({
      method: 'DELETE',
      path: '/v1/speech-to-text/transcripts/{transcription_id}',
      tags: ['speech-to-text'],
      summary: 'Delete Transcript By Id',
      description: 'Delete a previously generated transcript by its ID.',
      successDescription: 'Delete completed successfully.',
    })
    .input(
      v.object({
        transcription_id: v.pipe(
          v.string(),
          v.description('The unique ID of the transcript to delete'),
        ),
      }),
    )
    .output(v.any()),
  postV1SingleUseTokenTokenType: oc
    .route({
      method: 'POST',
      path: '/v1/single-use-token/{token_type}',
      tags: ['Single Use Token'],
      summary: 'Create Single Use Token',
      description:
        'Generate a time limited single-use token with embedded authentication for frontend clients.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        token_type: SingleUseTokenTypeSchema,
        max_session_duration_seconds: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', exclusiveMinimum: 0 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.gtValue(0),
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
              'Closes the realtime transcription session opened with this token after this many seconds. Only for realtime_scribe tokens.',
            ),
          ),
        ),
      }),
    )
    .output(SingleUseTokenResponseModelSchema),
  postV1ForcedAlignment: oc
    .route({
      method: 'POST',
      path: '/v1/forced-alignment',
      tags: ['forced-alignment'],
      summary: 'Create Forced Alignment',
      description:
        'Force align an audio file to text. Use this endpoint to get the timing information for each character and word in an audio file based on a provided text transcript.',
      successDescription: 'Successful Response',
    })
    .output(ForcedAlignmentResponseModelSchema),
  getV1ConvaiConversationGetSignedUrl: oc
    .route({
      method: 'GET',
      path: '/v1/convai/conversation/get-signed-url',
      tags: ['Agents Platform'],
      summary: 'Get Signed Url',
      description:
        'Get a signed url to start a conversation with an agent with an agent that requires authorization',
      successDescription: 'Successful Response',
    })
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
        include_conversation_id: v.optional(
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
              'Whether to include a conversation_id with the response. If included, the conversation_signature cannot be used again.',
            ),
          ),
        ),
        branch_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('The ID of the branch to use'),
          ),
        ),
        version_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('The ID of the version to use'),
          ),
        ),
        environment: v.optional(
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
              "The environment to use for resolving environment variables (e.g. 'production', 'staging'). Defaults to 'production'.",
            ),
          ),
        ),
        debug_events_request: v.optional(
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
              'Whether to enable debug events. Only available for users with editor access to the agent.',
            ),
          ),
        ),
      }),
    )
    .output(ConversationSignedUrlResponseModelSchema),
  getV1ConvaiConversationGetSignedUrl: oc
    .route({
      method: 'GET',
      path: '/v1/convai/conversation/get_signed_url',
      tags: ['Agents Platform'],
      summary: 'Get Signed Url',
      description:
        'Get a signed url to start a conversation with an agent with an agent that requires authorization',
      deprecated: true,
      successDescription: 'Successful Response',
    })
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
        include_conversation_id: v.optional(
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
              'Whether to include a conversation_id with the response. If included, the conversation_signature cannot be used again.',
            ),
          ),
        ),
        branch_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('The ID of the branch to use'),
          ),
        ),
        version_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('The ID of the version to use'),
          ),
        ),
        environment: v.optional(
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
              "The environment to use for resolving environment variables (e.g. 'production', 'staging'). Defaults to 'production'.",
            ),
          ),
        ),
        debug_events_request: v.optional(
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
              'Whether to enable debug events. Only available for users with editor access to the agent.',
            ),
          ),
        ),
      }),
    )
    .output(ConversationSignedUrlResponseModelSchema),
  getV1ConvaiConversationToken: oc
    .route({
      method: 'GET',
      path: '/v1/convai/conversation/token',
      tags: ['Agents Platform'],
      summary: 'Get Webrtc Token',
      description: 'Get a WebRTC session token for real-time communication.',
      successDescription: 'Successful Response',
    })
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
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'Optional custom participant name. If not provided, user ID will be used',
            ),
          ),
        ),
        branch_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('The ID of the branch to use'),
          ),
        ),
        version_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('The ID of the version to use'),
          ),
        ),
        environment: v.optional(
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
              "The environment to use for resolving environment variables (e.g. 'production', 'staging'). Defaults to 'production'.",
            ),
          ),
        ),
        debug_events_request: v.optional(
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
              'Whether to enable debug events. Only available for users with editor access to the agent.',
            ),
          ),
        ),
      }),
    )
    .output(TokenResponseModelSchema),
  postV1ConvaiTwilioOutboundCall: oc
    .route({
      method: 'POST',
      path: '/v1/convai/twilio/outbound-call',
      tags: ['Agents Platform'],
      summary: 'Handle An Outbound Call Via Twilio',
      description: 'Handle an outbound call via Twilio',
      successDescription: 'Successful Response',
    })
    .input(BodyHandleAnOutboundCallViaTwilioV1ConvaiTwilioOutboundCallPostSchema)
    .output(TwilioOutboundCallResponseSchema),
  postV1ConvaiTwilioRegisterCall: oc
    .route({
      method: 'POST',
      path: '/v1/convai/twilio/register-call',
      tags: ['Agents Platform'],
      summary: 'Register A Twilio Call And Return Twiml',
      description: 'Register a Twilio call and return TwiML to connect the call',
      successDescription: 'Successful Response',
    })
    .input(BodyRegisterATwilioCallAndReturnTwiMLV1ConvaiTwilioRegisterCallPostSchema),
  postV1ConvaiExotelOutboundCall: oc
    .route({
      method: 'POST',
      path: '/v1/convai/exotel/outbound-call',
      tags: ['Agents Platform'],
      summary: 'Handle An Outbound Call Via Exotel',
      description: 'Handle an outbound call via Exotel Connect API',
      successDescription: 'Successful Response',
    })
    .input(BodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPostSchema)
    .output(ExotelOutboundCallResponseSchema),
  postV1ConvaiWhatsappOutboundCall: oc
    .route({
      method: 'POST',
      path: '/v1/convai/whatsapp/outbound-call',
      tags: ['Agents Platform'],
      summary: 'Make An Outbound Call Via Whatsapp',
      description: 'Make an outbound call via WhatsApp',
      successDescription: 'Successful Response',
    })
    .input(BodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPostSchema)
    .output(WhatsAppOutboundCallResponseSchema),
  postV1ConvaiWhatsappOutboundMessage: oc
    .route({
      method: 'POST',
      path: '/v1/convai/whatsapp/outbound-message',
      tags: ['Agents Platform'],
      summary: 'Send An Outbound Message Via Whatsapp',
      description: 'Send an outbound message via WhatsApp',
      successDescription: 'Successful Response',
    })
    .input(BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostSchema)
    .output(WhatsAppOutboundMessageResponseSchema),
  postV1ConvaiAgentsCreate: oc
    .route({
      method: 'POST',
      path: '/v1/convai/agents/create',
      tags: ['Agents Platform'],
      summary: 'Create Agent',
      description: 'Create an agent from a config object',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        enable_versioning: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description('Deprecated: all agents are versioned. This parameter is ignored.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        conversation_config: ConversationalConfigAPIModelInputSchema,
        platform_settings: v.optional(
          v.pipe(
            v.union([AgentPlatformSettingsRequestModelSchema, v.null()]),
            v.description(
              "Platform settings for the agent are all settings that aren't related to the conversation orchestration and content.",
            ),
          ),
        ),
        workflow: v.optional(AgentWorkflowRequestModelSchema),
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
    .output(CreateAgentResponseModelSchema),
  getV1ConvaiAgentsSummaries: oc
    .route({
      method: 'GET',
      path: '/v1/convai/agents/summaries',
      tags: ['Agents Platform'],
      summary: 'Get Agent Summaries',
      description: 'Returns summaries for the specified agents.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        agent_ids: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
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
    ),
  getV1ConvaiAgentsAgentId: oc
    .route({
      method: 'GET',
      path: '/v1/convai/agents/{agent_id}',
      tags: ['Agents Platform'],
      summary: 'Get Agent',
      description: 'Retrieve config for an agent',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        version_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('The ID of the agent version to use'),
            v.metadata({ examples: ['agtvrsn_8901k4t9z5defmb8vh3e9361y7nj'] }),
          ),
        ),
        branch_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('The ID of the branch to use'),
            v.metadata({ examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'] }),
          ),
        ),
        include_procedure_generated_workflow_elements: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description(
              'Whether to include the workflow nodes and edges generated from structured procedures. When false, the workflow contains only authored elements.',
            ),
          ),
        ),
      }),
    )
    .output(GetAgentResponseModelSchema),
  deleteV1ConvaiAgentsAgentId: oc
    .route({
      method: 'DELETE',
      path: '/v1/convai/agents/{agent_id}',
      tags: ['Agents Platform'],
      summary: 'Delete Agent',
      description: 'Delete an agent',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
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
            v.description(
              'If set to true, the agent is deleted even if other agents use it as a subagent, and it is removed from those agents and their branches.',
            ),
          ),
        ),
      }),
    ),
  patchV1ConvaiAgentsAgentId: oc
    .route({
      method: 'PATCH',
      path: '/v1/convai/agents/{agent_id}',
      tags: ['Agents Platform'],
      summary: 'Patches An Agent Settings',
      description: 'Patches an Agent settings',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        enable_versioning_if_not_enabled: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description('Deprecated: all agents are versioned. This parameter is ignored.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        branch_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('The ID of the branch to use'),
            v.metadata({ examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'] }),
          ),
        ),
        include_procedure_generated_workflow_elements: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description(
              'Whether to include the workflow nodes and edges generated from structured procedures. When false, the workflow contains only authored elements.',
            ),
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
        workflow: v.optional(AgentWorkflowRequestModelSchema),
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
    .output(GetAgentResponseModelSchema),
  getV1ConvaiAgentsAgentIdSubagentDependents: oc
    .route({
      method: 'GET',
      path: '/v1/convai/agents/{agent_id}/subagent-dependents',
      tags: ['Agents Platform'],
      summary: 'Get Agent Subagent Dependents',
      description: 'Get a list of agents that use this agent as a subagent.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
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
              '30',
            ),
            v.description(
              'How many Agents to return at maximum. Can not exceed 100, defaults to 30.',
            ),
            v.metadata({ default: 30 }),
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(GetAgentSubagentDependentsResponseModelSchema),
  getV1ConvaiAgentsAgentIdWidget: oc
    .route({
      method: 'GET',
      path: '/v1/convai/agents/{agent_id}/widget',
      tags: ['Agents Platform'],
      summary: 'Get Agent Widget Config',
      description: 'Retrieve the widget configuration for an agent',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        conversation_signature: v.optional(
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
              'An expiring token that enables a websocket conversation to start. These can be generated for an agent using the /v1/convai/conversation/get_signed_url endpoint',
            ),
          ),
        ),
      }),
    )
    .output(GetAgentEmbedResponseModelSchema),
  getV1ConvaiAgentsAgentIdLink: oc
    .route({
      method: 'GET',
      path: '/v1/convai/agents/{agent_id}/link',
      tags: ['Agents Platform'],
      summary: 'Get Shareable Agent Link',
      description: 'Get the current link used to share the agent with others',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
      }),
    )
    .output(GetAgentLinkResponseModelSchema),
  postV1ConvaiAgentsAgentIdAvatar: oc
    .route({
      method: 'POST',
      path: '/v1/convai/agents/{agent_id}/avatar',
      tags: ['Agents Platform'],
      summary: 'Post Agent Avatar',
      description: 'Sets the avatar for an agent displayed in the widget',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
      }),
    )
    .output(PostAgentAvatarResponseModelSchema),
  postV1ConvaiAgentsAgentIdHoldAudio: oc
    .route({
      method: 'POST',
      path: '/v1/convai/agents/{agent_id}/hold-audio',
      tags: ['Agents Platform'],
      summary: 'Post Agent Hold Audio',
      description:
        "Sets the custom hold audio played on loop to callers waiting in the agent's concurrency wait queue. Replaces any previously uploaded clip.",
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
      }),
    )
    .output(PostAgentHoldAudioResponseModelSchema),
  deleteV1ConvaiAgentsAgentIdHoldAudio: oc
    .route({
      method: 'DELETE',
      path: '/v1/convai/agents/{agent_id}/hold-audio',
      tags: ['Agents Platform'],
      summary: 'Delete Agent Hold Audio',
      description:
        "Removes the agent's custom hold audio; queued callers hear the default hold tone again.",
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
      }),
    )
    .output(DeleteAgentHoldAudioResponseModelSchema),
  getV1ConvaiAgents: oc
    .route({
      method: 'GET',
      path: '/v1/convai/agents',
      tags: ['Agents Platform'],
      summary: 'List Agents',
      description: 'Returns a list of your agents and their metadata.',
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
              '30',
            ),
            v.description(
              'How many Agents to return at maximum. Can not exceed 100, defaults to 30.',
            ),
            v.metadata({ default: 30 }),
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
            v.description('Search by agents name.'),
          ),
        ),
        archived: v.optional(
          v.pipe(
            v.optional(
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
              'false',
            ),
            v.description('Filter agents by archived status'),
            v.metadata({ examples: [false] }),
          ),
        ),
        show_only_owned_agents: v.optional(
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
              'If set to true, the endpoint will omit any agents that were shared with you by someone else and include only the ones you own. Deprecated: use created_by_user_id instead.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        created_by_user_id: v.optional(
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
              "Filter agents by creator user ID. When set, only agents created by this user are returned. Takes precedence over show_only_owned_agents. Use '@me' to refer to the authenticated user.",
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
            v.description(
              'Filter agents by tag. Repeat the parameter to match any of several tags.',
            ),
            v.metadata({ examples: [['Customer Support']] }),
          ),
        ),
        sort_direction: v.optional(
          v.pipe(
            v.optional(SortDirectionSchema, 'desc'),
            v.description('The direction to sort the results'),
          ),
        ),
        sort_by: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  AgentSortBySchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('The field to sort the results by'),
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(GetAgentsPageResponseModelSchema),
  getV1ConvaiAgentAgentIdKnowledgeBaseSize: oc
    .route({
      method: 'GET',
      path: '/v1/convai/agent/{agent_id}/knowledge-base/size',
      tags: ['Agents Platform'],
      summary: "Returns The Size Of The Agent'S Knowledge Base",
      description: "Returns the number of pages in the agent's knowledge base.",
      successDescription: 'Successful Response',
    })
    .input(v.object({ agent_id: v.string() }))
    .output(GetAgentKnowledgebaseSizeResponseModelSchema),
  postV1ConvaiAgentAgentIdLlmUsageCalculate: oc
    .route({
      method: 'POST',
      path: '/v1/convai/agent/{agent_id}/llm-usage/calculate',
      tags: ['Agents Platform'],
      summary: 'Calculate Expected Llm Usage For An Agent',
      description: 'Calculates expected number of LLM tokens needed for the specified agent.',
      successDescription: 'Successful Response',
    })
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
    .output(LLMUsageCalculatorResponseModelSchema),
  postV1ConvaiAgentsAgentIdDuplicate: oc
    .route({
      method: 'POST',
      path: '/v1/convai/agents/{agent_id}/duplicate',
      tags: ['Agents Platform'],
      summary: 'Duplicate Agent',
      description:
        'Create a new agent by duplicating an existing one. The new agent gets a copy of every unarchived branch of the source agent, each with the same name and description and starting from the latest version on that branch. The live traffic split is copied onto the new branches, with any share held by a branch that was not copied moved to main. Version history, drafts, archived branches, past traffic splits and experiments are not copied.',
      successDescription: 'Successful Response',
    })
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
    .output(CreateAgentResponseModelSchema),
  postV1ConvaiAgentsAgentIdSimulateConversation: oc
    .route({
      method: 'POST',
      path: '/v1/convai/agents/{agent_id}/simulate-conversation',
      tags: ['Agents Platform'],
      summary: 'Simulates A Conversation',
      description:
        'Deprecated. This endpoint will be removed on 31 Oct 2026. Use the `/v1/convai/agent-testing/create` and `/v1/convai/agents/:agent_id/run-tests` endpoints to create and run simulations. Run a conversation between the agent and a simulated user.',
      deprecated: true,
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        simulation_specification: ConversationSimulationSpecificationSchema,
        extra_evaluation_criteria: v.optional(
          v.pipe(
            v.union([v.array(PromptEvaluationCriteriaSchema), v.null()]),
            v.description('A list of evaluation criteria to test'),
          ),
        ),
        new_turns_limit: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 100),
            v.description('Maximum number of new turns to generate in the conversation simulation'),
          ),
        ),
      }),
    )
    .output(AgentSimulatedChatTestResponseModelSchema),
  postV1ConvaiAgentsAgentIdSimulateConversationStream: oc
    .route({
      method: 'POST',
      path: '/v1/convai/agents/{agent_id}/simulate-conversation/stream',
      tags: ['Agents Platform'],
      summary: 'Simulates A Conversation (Stream)',
      description:
        'Deprecated. This endpoint will be removed on 31 Oct 2026. Use the `/v1/convai/agent-testing/create` and `/v1/convai/agents/:agent_id/run-tests` endpoints to create and run simulations. Run a conversation between the agent and a simulated user and stream back the response. Response is streamed back as partial lists of messages that should be concatenated and once the conversation has complete a single final message with the conversation analysis will be sent.',
      deprecated: true,
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        simulation_specification: ConversationSimulationSpecificationSchema,
        extra_evaluation_criteria: v.optional(
          v.pipe(
            v.union([v.array(PromptEvaluationCriteriaSchema), v.null()]),
            v.description('A list of evaluation criteria to test'),
          ),
        ),
        new_turns_limit: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 100),
            v.description('Maximum number of new turns to generate in the conversation simulation'),
          ),
        ),
      }),
    ),
  postV1ConvaiAgentTestingCreate: oc
    .route({
      method: 'POST',
      path: '/v1/convai/agent-testing/create',
      summary: 'Create Agent Response Test',
      description: 'Creates a new agent response test.',
      successDescription: 'Successful Response',
    })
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
    .output(CreateAgentTestResponseModelSchema),
  postV1ConvaiAgentTestingFolders: oc
    .route({
      method: 'POST',
      path: '/v1/convai/agent-testing/folders',
      tags: ['Agents Platform'],
      summary: 'Create Agent Test Folder',
      description: 'Creates a folder for organizing agent tests.',
      successDescription: 'Folder successfully created',
    })
    .input(BodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPostSchema)
    .output(CreateAgentTestFolderResponseModelSchema),
  getV1ConvaiAgentTestingFoldersFolderId: oc
    .route({
      method: 'GET',
      path: '/v1/convai/agent-testing/folders/{folder_id}',
      tags: ['Agents Platform'],
      summary: 'Get Agent Test Folder By Id',
      description: 'Gets an agent test folder by ID, including its folder path.',
      successDescription: 'Folder details retrieved successfully',
    })
    .input(
      v.object({
        folder_id: v.pipe(
          v.string(),
          v.description('The folder ID.'),
          v.metadata({ examples: ['tfld_7301khxdkycse5f88fzjdtrterzm'] }),
        ),
      }),
    )
    .output(GetAgentTestFolderResponseModelSchema),
  deleteV1ConvaiAgentTestingFoldersFolderId: oc
    .route({
      method: 'DELETE',
      path: '/v1/convai/agent-testing/folders/{folder_id}',
      tags: ['Agents Platform'],
      summary: 'Delete Agent Test Folder',
      description:
        'Deletes an agent test folder by ID. Use force=true to delete a non-empty folder and all its contents.',
      successStatus: 204,
      successDescription: 'Folder successfully deleted',
    })
    .input(
      v.object({
        folder_id: v.pipe(
          v.string(),
          v.description('The folder ID.'),
          v.metadata({ examples: ['tfld_7301khxdkycse5f88fzjdtrterzm'] }),
        ),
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
            v.description('Force delete. Required for deleting non-empty folders.'),
          ),
        ),
      }),
    ),
  patchV1ConvaiAgentTestingFoldersFolderId: oc
    .route({
      method: 'PATCH',
      path: '/v1/convai/agent-testing/folders/{folder_id}',
      tags: ['Agents Platform'],
      summary: 'Update Agent Test Folder',
      description:
        'Updates an agent test folder. Currently only supports updating the folder name.',
      successDescription: 'Folder successfully updated',
    })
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
    .output(GetAgentTestFolderResponseModelSchema),
  postV1ConvaiAgentTestingBulkMove: oc
    .route({
      method: 'POST',
      path: '/v1/convai/agent-testing/bulk-move',
      tags: ['Agents Platform'],
      summary: 'Bulk Move Tests To Folder',
      description: 'Moves multiple tests or folders from one folder to another.',
      successDescription: 'Tests or folders successfully moved to another folder',
    })
    .input(BodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePostSchema)
    .output(v.any()),
  getV1ConvaiAgentTestingTestId: oc
    .route({
      method: 'GET',
      path: '/v1/convai/agent-testing/{test_id}',
      summary: 'Get Agent Response Test By Id',
      description: 'Gets an agent response test by ID.',
      successDescription: 'Successful Response',
    })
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
    ),
  putV1ConvaiAgentTestingTestId: oc
    .route({
      method: 'PUT',
      path: '/v1/convai/agent-testing/{test_id}',
      summary: 'Update Agent Response Test',
      description: 'Updates an agent response test by ID.',
      successDescription: 'Successful Response',
    })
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
    ),
  deleteV1ConvaiAgentTestingTestId: oc
    .route({
      method: 'DELETE',
      path: '/v1/convai/agent-testing/{test_id}',
      summary: 'Delete Agent Response Test',
      description: 'Deletes an agent response test by ID.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        test_id: v.pipe(
          v.string(),
          v.description('The id of a chat response test. This is returned on test creation.'),
          v.metadata({ examples: ['TeaqRRdTcIfIu2i7BYfT'] }),
        ),
      }),
    )
    .output(v.any()),
  postV1ConvaiAgentTestingSummaries: oc
    .route({
      method: 'POST',
      path: '/v1/convai/agent-testing/summaries',
      summary: 'Get Agent Response Test Summaries By Ids',
      description: 'Gets agent response test summaries for the requested test IDs.',
      successDescription: 'Successful Response',
    })
    .input(ListTestsByIdsRequestModelSchema)
    .output(GetTestsSummariesByIdsResponseModelSchema),
  getV1ConvaiAgentTesting: oc
    .route({
      method: 'GET',
      path: '/v1/convai/agent-testing',
      summary: 'List Agent Response Tests',
      description:
        'Lists all agent response tests with pagination support and optional search filtering.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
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
              '30',
            ),
            v.description(
              'How many Tests to return at maximum. Can not exceed 100, defaults to 30.',
            ),
            v.metadata({ default: 30 }),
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
            v.description('Search query to filter tests and folders by name.'),
          ),
        ),
        parent_folder_id: v.optional(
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
              "Filter by parent folder ID. Use 'root' to get items in the root folder.",
            ),
          ),
        ),
        types: v.optional(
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
                    v.array(TestTypeSchema),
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
              'If present, the endpoint will return only tests/folders of the given types.',
            ),
          ),
        ),
        include_folders: v.optional(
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
            v.description('Deprecated. Use the `types` query param and include `folder` instead.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        sort_mode: v.optional(
          v.pipe(
            v.optional(v.picklist(['default', 'folders_first']), 'default'),
            v.description(
              "Sort mode for listing tests. Use 'folders_first' to place folders before tests.",
            ),
          ),
        ),
        sharing_mode: v.optional(
          v.pipe(
            v.optional(TestSharingModeSchema, 'all'),
            v.description(
              'Filter test visibility. Use `shared_with_me` to return only tests/folders shared with the current user that they did not create.',
            ),
          ),
        ),
        created_by_user_id: v.optional(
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
              "Filter tests and folders by creator user ID. Use '@me' to refer to the authenticated user.",
            ),
          ),
        ),
      }),
    )
    .output(GetTestsPageResponseModelSchema),
  getV1ConvaiTestInvocations: oc
    .route({
      method: 'GET',
      path: '/v1/convai/test-invocations',
      summary: 'List Test Invocations',
      description:
        'Lists all test invocations with pagination support and optional search filtering.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        agent_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter by agent ID'),
          ),
        ),
        branch_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter by branch ID'),
          ),
        ),
        created_by_user_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter by test run creator user ID'),
          ),
        ),
        test_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter to invocations that include a run of this test id'),
          ),
        ),
        start_time: v.optional(
          v.pipe(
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
            v.description('Inclusive lower bound on created_at, in unix seconds'),
          ),
        ),
        end_time: v.optional(
          v.pipe(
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
            v.description('Inclusive upper bound on created_at, in unix seconds'),
          ),
        ),
        version_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter by the agent version the tests ran against'),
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
              '30',
            ),
            v.description(
              'How many Tests to return at maximum. Can not exceed 100, defaults to 30.',
            ),
            v.metadata({ default: 30 }),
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
            v.description('Search query to filter tests and folders by name.'),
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(GetTestInvocationsPageResponseModelSchema),
  postV1ConvaiAgentsAgentIdRunTests: oc
    .route({
      method: 'POST',
      path: '/v1/convai/agents/{agent_id}/run-tests',
      summary: 'Run Tests On The Agent',
      description:
        'Run selected tests on the agent with provided configuration. If the agent configuration is provided, it will be used to override default agent configuration.',
      successDescription: 'Successful Response',
    })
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
        repeat_count: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)), 1),
            v.description(
              'Number of times to run each test. When greater than 1, results are grouped and summarized.',
            ),
          ),
        ),
      }),
    )
    .output(GetTestSuiteInvocationResponseModelSchema),
  getV1ConvaiTestInvocationsTestInvocationId: oc
    .route({
      method: 'GET',
      path: '/v1/convai/test-invocations/{test_invocation_id}',
      summary: 'Get Test Invocation',
      description: 'Gets a test invocation by ID.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        test_invocation_id: v.pipe(
          v.string(),
          v.description('The id of a test invocation. This is returned when tests are run.'),
        ),
      }),
    )
    .output(GetTestSuiteInvocationResponseModelSchema),
  patchV1ConvaiTestInvocationsTestInvocationId: oc
    .route({
      method: 'PATCH',
      path: '/v1/convai/test-invocations/{test_invocation_id}',
      summary: 'Update Test Invocation',
      description: 'Updates the user-provided name of a test invocation.',
      successDescription: 'Successful Response',
    })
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
    .output(GetTestSuiteInvocationResponseModelSchema),
  postV1ConvaiTestInvocationsTestInvocationIdCancel: oc
    .route({
      method: 'POST',
      path: '/v1/convai/test-invocations/{test_invocation_id}/cancel',
      summary: 'Cancel Test Invocation',
      description: 'Cancels all pending runs in a test invocation.',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        test_invocation_id: v.pipe(
          v.string(),
          v.description('The id of a test invocation. This is returned when tests are run.'),
        ),
      }),
    ),
  postV1ConvaiTestInvocationsTestInvocationIdResubmit: oc
    .route({
      method: 'POST',
      path: '/v1/convai/test-invocations/{test_invocation_id}/resubmit',
      summary: 'Resubmit Tests',
      description: 'Resubmits specific test runs from a test invocation.',
      successDescription: 'Successful Response',
    })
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
    .output(v.any()),
  getV1ConvaiConversations: oc
    .route({
      method: 'GET',
      path: '/v1/convai/conversations',
      tags: ['Agents Platform'],
      summary: 'Get Conversations',
      description:
        'Get all conversations of agents that user owns. With option to restrict to a specific agent.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
        agent_id: v.optional(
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
              'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
            ),
            v.metadata({
              examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
            }),
          ),
        ),
        visited_agent_ids: v.optional(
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
                    v.maxLength(50),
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
              'Filter conversations where any of these agents participated. Can not exceed 50 values.',
            ),
          ),
        ),
        visited_agent_branch_ids: v.optional(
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
                    v.maxLength(50),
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
              'Filter conversations where any of these agent branches participated. Can not exceed 50 values.',
            ),
          ),
        ),
        triggered_procedure_ids: v.optional(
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
                    v.maxLength(50),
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
              'Filter conversations where any of these procedures were triggered. Can not exceed 50 values.',
            ),
          ),
        ),
        call_successful: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  EvaluationResultFilterSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('The result of the success evaluation'),
            v.metadata({ examples: ['success'] }),
          ),
        ),
        call_start_before_unix: v.optional(
          v.pipe(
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
            v.description(
              'Unix timestamp (in seconds) to filter conversations up to this start date.',
            ),
          ),
        ),
        call_start_after_unix: v.optional(
          v.pipe(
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
            v.description(
              'Unix timestamp (in seconds) to filter conversations after to this start date.',
            ),
          ),
        ),
        call_duration_min_secs: v.optional(
          v.pipe(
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
            v.description('Minimum call duration in seconds.'),
          ),
        ),
        call_duration_max_secs: v.optional(
          v.pipe(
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
            v.description('Maximum call duration in seconds.'),
          ),
        ),
        rating_max: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1, maximum: 5 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                    v.maxValue(5),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Maximum overall rating (1-5).'),
          ),
        ),
        rating_min: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1, maximum: 5 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                    v.maxValue(5),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Minimum overall rating (1-5).'),
          ),
        ),
        has_feedback_comment: v.optional(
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
            v.description('Filter conversations with user feedback comments.'),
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
            v.description('Filter conversations by the user ID who initiated them.'),
          ),
        ),
        evaluation_params: v.optional(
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
            v.description(
              'Evaluation filters. Repeat param. Format: criteria_id:result where result is one of success|failure|unknown. Example: eval=value_framing:success',
            ),
          ),
        ),
        data_collection_params: v.optional(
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
            v.description(
              'Data collection filters. Repeat param. Format: id:op:value where op is one of eq|neq|gt|gte|lt|lte|in. For in, pipe-delimit values. An empty value matches conversations where the field was not collected (id:eq:), and neq with an empty value matches where it was (id:neq:). eq is exact equality. gt|gte|lt|lte require a numeric value.',
            ),
          ),
        ),
        dynamic_variable_params: v.optional(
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
            v.description(
              "Dynamic variable filters. Repeat param. Format: name:op:value where op is one of eq|neq|gt|gte|lt|lte|in. For in, pipe-delimit values. An empty value matches conversations where the variable was not set (name:eq:), and neq with an empty value matches where it was (name:neq:). eq is exact equality. gt|gte|lt|lte require a numeric value. Names containing ':' cannot be expressed.",
            ),
          ),
        ),
        data_collection_filter: v.optional(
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
              'A single data collection filter, for callers that can only send one scalar value per query param. Same format as data_collection_params (id:op:value); combined with it when both are given.',
            ),
          ),
        ),
        dynamic_variable_filter: v.optional(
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
              'A single dynamic variable filter, for callers that can only send one scalar value per query param. Same format as dynamic_variable_params (name:op:value); combined with it when both are given.',
            ),
          ),
        ),
        data_collection_ids: v.optional(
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
            v.description(
              'Data collection field IDs to include in each conversation summary. Repeat param. When omitted, data_collection_results is not returned.',
            ),
          ),
        ),
        evaluation_criteria_ids: v.optional(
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
            v.description(
              'Evaluation criteria IDs to include in each conversation summary. Repeat param. When omitted, evaluation_criteria_results is not returned.',
            ),
          ),
        ),
        tool_names: v.optional(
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
            v.description('Filter conversations by tool names used during the call.'),
          ),
        ),
        tool_names_successful: v.optional(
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
            v.description('Filter conversations by tool names that had successful calls.'),
          ),
        ),
        tool_names_errored: v.optional(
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
            v.description('Filter conversations by tool names that had errored calls.'),
          ),
        ),
        tool_ids: v.optional(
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
            v.description(
              "Filter conversations by IDs of tools used during the call. Use '__system_<tool_name>' for system tools. Unlike tool_names, distinguishes between tools that share a name.",
            ),
          ),
        ),
        tool_ids_successful: v.optional(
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
            v.description('Filter conversations by IDs of tools that had successful calls.'),
          ),
        ),
        tool_ids_errored: v.optional(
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
            v.description('Filter conversations by IDs of tools that had errored calls.'),
          ),
        ),
        include_invalid_tool_calls: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Also match tool calls that never ran.'),
          ),
        ),
        main_languages: v.optional(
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
            v.description('Filter conversations by detected main language (language code).'),
          ),
        ),
        phone_number_ids: v.optional(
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
            v.description('Filter conversations by agent phone number IDs.'),
          ),
        ),
        whatsapp_phone_number_ids: v.optional(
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
            v.description('Filter conversations by agent WhatsApp number IDs.'),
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
              '30',
            ),
            v.description(
              'How many conversations to return at maximum. Can not exceed 100, defaults to 30.',
            ),
            v.metadata({ default: 30 }),
          ),
        ),
        summary_mode: v.optional(
          v.pipe(
            v.optional(v.picklist(['exclude', 'include']), 'exclude'),
            v.description('Whether to include transcript summaries in the response.'),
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
            v.description('Full-text or fuzzy search over transcript messages'),
            v.metadata({ deprecated: true }),
          ),
        ),
        conversation_initiation_source: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                ConversationInitiationSourceSchema,
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        text_only: v.optional(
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
        conversation_product_type: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  ConversationProductSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Restrict results to a single conversation product surface.'),
          ),
        ),
        branch_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter conversations by branch ID.'),
          ),
        ),
        version_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter conversations by version ID.'),
          ),
        ),
        parent_conversation_id: v.optional(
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
              'Filter conversations by parent conversation ID for subagent conversations.',
            ),
          ),
        ),
        topic_ids: v.optional(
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
            v.description('Filter conversations by topic IDs assigned during topic discovery.'),
          ),
        ),
        exclude_statuses: v.optional(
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
                    v.array(
                      v.picklist(['initiated', 'in-progress', 'processing', 'done', 'failed']),
                    ),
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
              'Exclude conversations with the given statuses. Useful for hiding in-progress / processing conversations from list views.',
            ),
          ),
        ),
        tag_ids: v.optional(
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
            v.description(
              'Filter conversations by conversation tag IDs assigned via the conversation-tags endpoints.',
            ),
          ),
        ),
        workflow_node_entered_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter conversations to only those that entered the given node.'),
          ),
        ),
        termination_reasons: v.optional(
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
            v.description(
              'Filter conversations by their stored termination_reason (metadata.termination_reason). Repeat param to match any of several.',
            ),
          ),
        ),
        guardrail_types: v.optional(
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
                    v.array(GuardrailTypeSchema),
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
              'Filter to conversations where a guardrail of any of these types triggered (metadata.triggered_guardrails.guardrail_type). Repeat param to match any of several.',
            ),
          ),
        ),
        custom_guardrail_names: v.optional(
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
            v.description(
              'Filter to conversations where a custom guardrail with any of these names triggered (metadata.triggered_guardrails.guardrail_name). Only custom guardrails carry a name. Repeat param to match any of several.',
            ),
          ),
        ),
        sort_direction: v.optional(
          v.pipe(
            v.optional(SortDirectionSchema, 'desc'),
            v.description(
              'The direction to sort conversations by call start time. Defaults to descending (newest first).',
            ),
          ),
        ),
      }),
    )
    .output(GetConversationsPageResponseModelSchema),
  postV1ConvaiConversations: oc
    .route({
      method: 'POST',
      path: '/v1/convai/conversations',
      tags: ['Agents Platform'],
      summary: 'Create Conversation',
      description:
        'Create a text conversation with an agent. This does not run the agent, and the agent sends no first message. This endpoint is in alpha and may change.',
      successDescription: 'Successful Response',
    })
    .input(CreateAgentConversationRequestSchema)
    .output(CreateAgentConversationResponseSchema),
  getV1ConvaiUsers: oc
    .route({
      method: 'GET',
      path: '/v1/convai/users',
      tags: ['Agents Platform'],
      summary: 'Get Conversation Users',
      description: 'Get distinct users from conversations with pagination.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        agent_id: v.optional(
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
              'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
            ),
            v.metadata({
              examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
            }),
          ),
        ),
        branch_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter conversations by branch ID.'),
          ),
        ),
        call_start_before_unix: v.optional(
          v.pipe(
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
            v.description(
              'Unix timestamp (in seconds) to filter conversations up to this start date.',
            ),
          ),
        ),
        call_start_after_unix: v.optional(
          v.pipe(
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
            v.description(
              'Unix timestamp (in seconds) to filter conversations after to this start date.',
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
            v.description('Search/filter by user ID (exact match).'),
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
              '30',
            ),
            v.description('How many users to return at maximum. Defaults to 30.'),
            v.metadata({ default: 30 }),
          ),
        ),
        sort_by: v.optional(
          v.pipe(
            v.optional(UsersSortBySchema, 'last_contact_unix_secs'),
            v.description('The field to sort the results by. Defaults to last_contact_unix_secs.'),
          ),
        ),
        sort_direction: v.optional(
          v.pipe(
            v.optional(SortDirectionSchema, 'desc'),
            v.description('The direction to sort the results'),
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(GetConversationUsersPageResponseModelSchema),
  getV1ConvaiConversationsResolve: oc
    .route({
      method: 'GET',
      path: '/v1/convai/conversations/resolve',
      tags: ['Agents Platform'],
      summary: 'Resolve Conversation Reference',
      description:
        'Resolve a conversation URL (a Slack message URL or a Zendesk ticket URL) to the deterministic conversation ID for the given agent, then confirm the conversation exists.',
      successDescription: 'Successful Response',
    })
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
    .output(GetConversationResponseModelSchema),
  getV1ConvaiConversationsConversationId: oc
    .route({
      method: 'GET',
      path: '/v1/convai/conversations/{conversation_id}',
      tags: ['Agents Platform'],
      summary: 'Get Conversation Details',
      description: 'Get the details of a particular conversation',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description("The id of the conversation you're taking the action on."),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        format: v.optional(
          v.pipe(
            v.optional(v.picklist(['json', 'opentelemetry']), 'json'),
            v.description(
              "Response format. Defaults to 'json'. Set to 'opentelemetry' for an OTLP-compatible trace payload using the same structure as the post-call webhook.",
            ),
          ),
        ),
      }),
    )
    .output(GetConversationResponseModelSchema),
  deleteV1ConvaiConversationsConversationId: oc
    .route({
      method: 'DELETE',
      path: '/v1/convai/conversations/{conversation_id}',
      tags: ['Agents Platform'],
      summary: 'Delete Conversation',
      description: 'Delete a particular conversation',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description("The id of the conversation you're taking the action on."),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .output(v.any()),
  getV1ConvaiConversationsConversationIdSummary: oc
    .route({
      method: 'GET',
      path: '/v1/convai/conversations/{conversation_id}/summary',
      tags: ['Agents Platform'],
      summary: 'Get Conversation Summary',
      description:
        'Get a lightweight summary of a conversation: its title, the generated transcript summary, whether the call was successful, and — only when the conversation is short — the plain chat messages. Tool calls, tool results, and contextual updates are omitted so the response stays small. Use this instead of the full conversation endpoint when you only need the gist (e.g. an agent reading many conversations); use GET /v1/convai/conversations/{conversation_id} when you need the full transcript with tool calls and contextual updates.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description("The id of the conversation you're taking the action on."),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        max_messages: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '40',
            ),
            v.description(
              'Maximum number of chat message turns to include inline. When the conversation has more than this, the messages are omitted and messages_omitted is set.',
            ),
            v.metadata({ default: 40 }),
          ),
        ),
      }),
    )
    .output(GetConversationSummaryResponseModelSchema),
  getV1ConvaiConversationsConversationIdSipMessages: oc
    .route({
      method: 'GET',
      path: '/v1/convai/conversations/{conversation_id}/sip-messages',
      tags: ['Agents Platform'],
      summary: 'Get Sip Messages For A Conversation',
      description: "Get SIP messages associated with a conversation's phone call",
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description("The id of the conversation you're taking the action on."),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 20 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(20),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(GetSIPLogMessagesResponseSchema),
  getV1ConvaiConversationsConversationIdAudio: oc
    .route({
      method: 'GET',
      path: '/v1/convai/conversations/{conversation_id}/audio',
      tags: ['Agents Platform'],
      summary: 'Get Conversation Audio',
      description: 'Get the audio recording of a particular conversation',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description("The id of the conversation you're taking the action on."),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    ),
  getV1ConvaiConversationsConversationIdFilesFileId: oc
    .route({
      method: 'GET',
      path: '/v1/convai/conversations/{conversation_id}/files/{file_id}',
      tags: ['Agents Platform'],
      summary: 'Get Conversation File',
      description:
        'Download a file the user attached to a conversation, including while the conversation is still active.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description("The id of the conversation you're taking the action on."),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        file_id: v.pipe(v.string(), v.description('The file ID returned when it was uploaded.')),
      }),
    ),
  deleteV1ConvaiConversationsConversationIdFilesFileId: oc
    .route({
      method: 'DELETE',
      path: '/v1/convai/conversations/{conversation_id}/files/{file_id}',
      tags: ['Agents Platform'],
      summary: 'Delete File Upload',
      description:
        "Remove a file upload from a conversation. Only possible if the file hasn't already been used in the conversation.",
      successDescription: 'Successful Response',
    })
    .input(v.object({ file_id: v.string(), conversation_id: v.string() }))
    .output(ConvAIFileUploadResponseModelSchema),
  postV1ConvaiConversationsConversationIdFeedback: oc
    .route({
      method: 'POST',
      path: '/v1/convai/conversations/{conversation_id}/feedback',
      tags: ['Agents Platform'],
      summary: 'Send Conversation Feedback',
      description: 'Send the feedback for the given conversation',
      successDescription: 'Successful Response',
    })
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
    .output(v.any()),
  getV1ConvaiConversationsMessagesTextSearch: oc
    .route({
      method: 'GET',
      path: '/v1/convai/conversations/messages/text-search',
      tags: ['Agents Platform'],
      summary: 'Text Search Conversation Messages',
      description: 'Search through conversation transcript messages by full-text and fuzzy search',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        text_query: v.pipe(
          v.string(),
          v.description('The search query text for full-text and fuzzy matching'),
        ),
        agent_id: v.optional(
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
              'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
            ),
            v.metadata({
              examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
            }),
          ),
        ),
        visited_agent_ids: v.optional(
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
                    v.maxLength(50),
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
              'Filter conversations where any of these agents participated. Can not exceed 50 values.',
            ),
          ),
        ),
        visited_agent_branch_ids: v.optional(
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
                    v.maxLength(50),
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
              'Filter conversations where any of these agent branches participated. Can not exceed 50 values.',
            ),
          ),
        ),
        triggered_procedure_ids: v.optional(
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
                    v.maxLength(50),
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
              'Filter conversations where any of these procedures were triggered. Can not exceed 50 values.',
            ),
          ),
        ),
        call_successful: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  EvaluationResultFilterSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('The result of the success evaluation'),
            v.metadata({ examples: ['success'] }),
          ),
        ),
        call_start_before_unix: v.optional(
          v.pipe(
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
            v.description(
              'Unix timestamp (in seconds) to filter conversations up to this start date.',
            ),
          ),
        ),
        call_start_after_unix: v.optional(
          v.pipe(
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
            v.description(
              'Unix timestamp (in seconds) to filter conversations after to this start date.',
            ),
          ),
        ),
        call_duration_min_secs: v.optional(
          v.pipe(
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
            v.description('Minimum call duration in seconds.'),
          ),
        ),
        call_duration_max_secs: v.optional(
          v.pipe(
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
            v.description('Maximum call duration in seconds.'),
          ),
        ),
        rating_max: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1, maximum: 5 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                    v.maxValue(5),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Maximum overall rating (1-5).'),
          ),
        ),
        rating_min: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1, maximum: 5 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                    v.maxValue(5),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Minimum overall rating (1-5).'),
          ),
        ),
        has_feedback_comment: v.optional(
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
            v.description('Filter conversations with user feedback comments.'),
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
            v.description('Filter conversations by the user ID who initiated them.'),
          ),
        ),
        evaluation_params: v.optional(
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
            v.description(
              'Evaluation filters. Repeat param. Format: criteria_id:result where result is one of success|failure|unknown. Example: eval=value_framing:success',
            ),
          ),
        ),
        data_collection_params: v.optional(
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
            v.description(
              'Data collection filters. Repeat param. Format: id:op:value where op is one of eq|neq|gt|gte|lt|lte|in. For in, pipe-delimit values. An empty value matches conversations where the field was not collected (id:eq:), and neq with an empty value matches where it was (id:neq:). eq is exact equality. gt|gte|lt|lte require a numeric value.',
            ),
          ),
        ),
        dynamic_variable_params: v.optional(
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
            v.description(
              "Dynamic variable filters. Repeat param. Format: name:op:value where op is one of eq|neq|gt|gte|lt|lte|in. For in, pipe-delimit values. An empty value matches conversations where the variable was not set (name:eq:), and neq with an empty value matches where it was (name:neq:). eq is exact equality. gt|gte|lt|lte require a numeric value. Names containing ':' cannot be expressed.",
            ),
          ),
        ),
        tool_names: v.optional(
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
            v.description('Filter conversations by tool names used during the call.'),
          ),
        ),
        tool_names_successful: v.optional(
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
            v.description('Filter conversations by tool names that had successful calls.'),
          ),
        ),
        tool_names_errored: v.optional(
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
            v.description('Filter conversations by tool names that had errored calls.'),
          ),
        ),
        tool_ids: v.optional(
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
            v.description(
              "Filter conversations by IDs of tools used during the call. Use '__system_<tool_name>' for system tools. Unlike tool_names, distinguishes between tools that share a name.",
            ),
          ),
        ),
        tool_ids_successful: v.optional(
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
            v.description('Filter conversations by IDs of tools that had successful calls.'),
          ),
        ),
        tool_ids_errored: v.optional(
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
            v.description('Filter conversations by IDs of tools that had errored calls.'),
          ),
        ),
        include_invalid_tool_calls: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Also match tool calls that never ran.'),
          ),
        ),
        main_languages: v.optional(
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
            v.description('Filter conversations by detected main language (language code).'),
          ),
        ),
        phone_number_ids: v.optional(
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
            v.description('Filter conversations by agent phone number IDs.'),
          ),
        ),
        whatsapp_phone_number_ids: v.optional(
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
            v.description('Filter conversations by agent WhatsApp number IDs.'),
          ),
        ),
        exclude_statuses: v.optional(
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
                    v.array(
                      v.picklist(['initiated', 'in-progress', 'processing', 'done', 'failed']),
                    ),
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
              'Exclude conversations with the given statuses. Useful for hiding in-progress / processing conversations from list views.',
            ),
          ),
        ),
        termination_reasons: v.optional(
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
            v.description(
              'Filter conversations by their stored termination_reason (metadata.termination_reason). Repeat param to match any of several.',
            ),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(50),
              ),
              '20',
            ),
            v.description('Number of results per page. Max 50.'),
            v.metadata({ default: 20 }),
          ),
        ),
        summary_mode: v.optional(
          v.pipe(
            v.optional(v.picklist(['exclude', 'include']), 'exclude'),
            v.description('Whether to include transcript summaries in the response.'),
          ),
        ),
        conversation_initiation_source: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                ConversationInitiationSourceSchema,
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        text_only: v.optional(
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
        conversation_product_type: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  ConversationProductSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Restrict results to a single conversation product surface.'),
          ),
        ),
        branch_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter conversations by branch ID.'),
          ),
        ),
        version_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter conversations by version ID.'),
          ),
        ),
        topic_ids: v.optional(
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
            v.description('Filter conversations by topic IDs assigned during topic discovery.'),
          ),
        ),
        sort_by: v.optional(
          v.pipe(
            v.optional(MessageSearchSortBySchema, 'search_score'),
            v.description(
              "Sort order for search results. 'search_score' sorts by search score, 'created_at' sorts by conversation start time.",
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(MessagesSearchResponseSchema),
  getV1ConvaiConversationsMessagesSmartSearch: oc
    .route({
      method: 'GET',
      path: '/v1/convai/conversations/messages/smart-search',
      tags: ['Agents Platform'],
      summary: 'Smart Search Conversation Messages',
      description:
        'Search conversation transcripts by semantic similarity to surface relevant messages based on meaning and intent, rather than exact keyword matches',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        text_query: v.pipe(
          v.string(),
          v.description('The search query text for semantic similarity matching'),
        ),
        agent_id: v.optional(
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
              'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
            ),
            v.metadata({
              examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
            }),
          ),
        ),
        branch_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter conversations by branch ID.'),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(50),
              ),
              '20',
            ),
            v.description('Number of results per page. Max 50.'),
            v.metadata({ default: 20 }),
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(MessagesSearchResponseSchema),
  postV1ConvaiConversationsConversationIdTags: oc
    .route({
      method: 'POST',
      path: '/v1/convai/conversations/{conversation_id}/tags',
      tags: ['Agents Platform'],
      summary: 'Assign Conversation Tags',
      description:
        'Assign one or more conversation tags to a conversation. Tags that are already assigned are ignored. Tags must belong to the same workspace.',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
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
    ),
  deleteV1ConvaiConversationsConversationIdTagsTagId: oc
    .route({
      method: 'DELETE',
      path: '/v1/convai/conversations/{conversation_id}/tags/{tag_id}',
      tags: ['Agents Platform'],
      summary: 'Unassign Conversation Tag',
      description: 'Remove a single conversation tag from a conversation.',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(v.object({ conversation_id: v.string(), tag_id: v.string() })),
  getV1ConvaiTags: oc
    .route({
      method: 'GET',
      path: '/v1/convai/tags',
      tags: ['Agents Platform'],
      summary: 'List Conversation Tags',
      description:
        'List conversation tags for the workspace, ordered by most recently created first.',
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
            v.description('How many conversation tags to return. Can not exceed 100.'),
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(GetConversationTagsPageResponseModelSchema),
  postV1ConvaiTags: oc
    .route({
      method: 'POST',
      path: '/v1/convai/tags',
      tags: ['Agents Platform'],
      summary: 'Create Conversation Tag',
      description: 'Create a new conversation tag for the workspace.',
      successDescription: 'Successful Response',
    })
    .input(CreateConversationTagRequestModelSchema)
    .output(ConversationTagResponseModelSchema),
  getV1ConvaiTagsTagId: oc
    .route({
      method: 'GET',
      path: '/v1/convai/tags/{tag_id}',
      tags: ['Agents Platform'],
      summary: 'Get Conversation Tag',
      description: 'Get a conversation tag by ID.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ tag_id: v.string() }))
    .output(ConversationTagResponseModelSchema),
  deleteV1ConvaiTagsTagId: oc
    .route({
      method: 'DELETE',
      path: '/v1/convai/tags/{tag_id}',
      tags: ['Agents Platform'],
      summary: 'Delete Conversation Tag',
      description: 'Delete a conversation tag. Restricted to the tag owner or a workspace admin.',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(v.object({ tag_id: v.string() })),
  patchV1ConvaiTagsTagId: oc
    .route({
      method: 'PATCH',
      path: '/v1/convai/tags/{tag_id}',
      tags: ['Agents Platform'],
      summary: 'Update Conversation Tag',
      description:
        "Update a conversation tag's title and/or description. Restricted to the tag owner or a workspace admin.",
      successDescription: 'Successful Response',
    })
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
    .output(ConversationTagResponseModelSchema),
  getV1ConvaiAgentsAgentIdTriageTickets: oc
    .route({
      method: 'GET',
      path: '/v1/convai/agents/{agent_id}/triage-tickets',
      summary: 'List Agent Conversation Tickets',
      description:
        "List an agent's issues, ordered by most recently created first unless sorted by priority. These are issues about the agent's own performance on a conversation (to work on with Architect), not tickets an agent opens for end users.",
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        agent_id: v.string(),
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
            v.description('How many agent issues to return. Can not exceed 100.'),
            v.metadata({ default: 100 }),
          ),
        ),
        conversation_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter agent issues by conversation id.'),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  AgentConversationTicketStatusSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Filter agent issues by status.'),
          ),
        ),
        sources: v.optional(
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
                    v.array(AgentConversationTicketSourceSchema),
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
              'Filter agent issues by how they were raised (qa, agent, manual). Repeat the parameter to filter by multiple sources.',
            ),
          ),
        ),
        priorities: v.optional(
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
                    v.array(AgentConversationTicketPrioritySchema),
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
              'Filter agent issues by priority. Repeat the parameter to filter by multiple priorities.',
            ),
          ),
        ),
        sort_by: v.optional(
          v.pipe(
            v.optional(AgentConversationTicketSortBySchema, 'created_at'),
            v.description(
              'Order by most recently created, by priority (most urgent first, then most recently created), by most recently reported (the newest report merged into the agent issue, else its creation), or by report count (most reports merged into the agent issue first, then most recently created).',
            ),
          ),
        ),
        owner_user_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description("Filter agent issues by creator. Use 'agent' for agent-raised issues."),
          ),
        ),
        assignee_user_id: v.optional(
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
              "Filter agent issues by assignee. Use 'unassigned' for issues with no assignee.",
            ),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter agent issues by an exact label.'),
          ),
        ),
        merged_into_ticket_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter agent issues merged into this issue.'),
          ),
        ),
        search: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(200)),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              "Case-insensitive free-text search across the agent issue's title, description, comments, and turn comments.",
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(GetAgentConversationTicketsPageResponseModelSchema),
  postV1ConvaiAgentsAgentIdTriageTickets: oc
    .route({
      method: 'POST',
      path: '/v1/convai/agents/{agent_id}/triage-tickets',
      summary: 'Create Manual Agent Ticket',
      description:
        "Manually raise a follow-up issue against an agent, not tied to any conversation (for example a task like 'add the KB about X'). Without a title, one is derived from the comment. Requires viewer access to the agent.",
      successDescription: 'Successful Response',
    })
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
    .output(AgentConversationTicketResponseModelSchema),
  getV1ConvaiTriageTickets: oc
    .route({
      method: 'GET',
      path: '/v1/convai/triage-tickets',
      summary: 'List Workspace Conversation Tickets',
      description:
        'List agent issues across every agent in the workspace, ordered by most recently created first. Use this to build a workspace-wide view (for example, issues assigned to the caller). Supports the same filters, sorting and search as the per-agent endpoint. Issues for agents the caller cannot access are omitted.',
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
            v.description('How many agent issues to return. Can not exceed 100.'),
            v.metadata({ default: 100 }),
          ),
        ),
        agent_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Only issues for this agent.'),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  AgentConversationTicketStatusSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Filter agent issues by status.'),
          ),
        ),
        sources: v.optional(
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
                    v.array(AgentConversationTicketSourceSchema),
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
              'Filter agent issues by how they were raised (qa, agent, manual). Repeat the parameter to filter by multiple sources.',
            ),
          ),
        ),
        priorities: v.optional(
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
                    v.array(AgentConversationTicketPrioritySchema),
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
              'Filter agent issues by priority. Repeat the parameter to filter by multiple priorities.',
            ),
          ),
        ),
        sort_by: v.optional(
          v.pipe(
            v.optional(AgentConversationTicketSortBySchema, 'created_at'),
            v.description(
              'Order by most recently created, by priority (most urgent first, then most recently created), by most recently reported (the newest report merged into the agent issue, else its creation), or by report count (most reports merged into the agent issue first, then most recently created).',
            ),
          ),
        ),
        owner_user_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description("Filter agent issues by creator. Use 'agent' for agent-raised issues."),
          ),
        ),
        assignee_user_id: v.optional(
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
              "Filter agent issues by assignee. Use 'unassigned' for issues with no assignee.",
            ),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter agent issues by an exact label.'),
          ),
        ),
        merged_into_ticket_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter agent issues merged into this issue.'),
          ),
        ),
        search: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(200)),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              "Case-insensitive free-text search across the agent issue's title, description, comments, and turn comments.",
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(GetAgentConversationTicketsPageResponseModelSchema),
  postV1ConvaiTriageTickets: oc
    .route({
      method: 'POST',
      path: '/v1/convai/triage-tickets',
      summary: 'Create Agent Conversation Ticket',
      description:
        "Raise an issue about an agent's performance on a conversation, to work on with Architect. Provide an overall comment and/or turn-level comments describing what went wrong.",
      successDescription: 'Successful Response',
    })
    .input(CreateAgentConversationTicketRequestModelSchema)
    .output(AgentConversationTicketResponseModelSchema),
  getV1ConvaiAgentsAgentIdTriageTicketsAssignableUsers: oc
    .route({
      method: 'GET',
      path: '/v1/convai/agents/{agent_id}/triage-tickets/assignable-users',
      summary: 'Get Agent Conversation Ticket Assignable Users',
      description:
        'All non-service-account workspace members, each flagged with whether they currently have at least viewer access to the agent. Members without access are included (not filtered out) so the UI can offer them as an assignee and prompt to grant access first.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ agent_id: v.string() }))
    .output(v.array(AssignableUserResponseModelSchema)),
  getV1ConvaiTriageTicketsAgentqaTicketId: oc
    .route({
      method: 'GET',
      path: '/v1/convai/triage-tickets/{agentqa_ticket_id}',
      summary: 'Get Agent Conversation Ticket',
      description: 'Get an agent issue by ID.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ agentqa_ticket_id: v.string() }))
    .output(AgentConversationTicketResponseModelSchema),
  deleteV1ConvaiTriageTicketsAgentqaTicketId: oc
    .route({
      method: 'DELETE',
      path: '/v1/convai/triage-tickets/{agentqa_ticket_id}',
      summary: 'Delete Agent Conversation Ticket',
      description: 'Delete an agent issue. Restricted to the issue creator or a workspace admin.',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(v.object({ agentqa_ticket_id: v.string() })),
  patchV1ConvaiTriageTicketsAgentqaTicketId: oc
    .route({
      method: 'PATCH',
      path: '/v1/convai/triage-tickets/{agentqa_ticket_id}',
      summary: 'Update Agent Conversation Ticket',
      description:
        "Update an agent issue's title, comment, status, priority, and/or assignee. Requires viewer access to the issue's agent.",
      successDescription: 'Successful Response',
    })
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
    .output(AgentConversationTicketResponseModelSchema),
  postV1ConvaiTriageTicketsAgentqaTicketIdComments: oc
    .route({
      method: 'POST',
      path: '/v1/convai/triage-tickets/{agentqa_ticket_id}/comments',
      summary: 'Add Comment To Agent Conversation Ticket',
      description:
        "Append a comment discussing how to resolve the agent issue. Requires viewer access to the issue's agent.",
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        agentqa_ticket_id: v.string(),
        comment: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10000)),
          v.description('A comment discussing how to resolve the agent issue.'),
        ),
      }),
    )
    .output(AgentConversationTicketResponseModelSchema),
  postV1ConvaiTriageTicketsAgentqaTicketIdMerge: oc
    .route({
      method: 'POST',
      path: '/v1/convai/triage-tickets/{agentqa_ticket_id}/merge',
      summary: 'Merge Agent Conversation Tickets',
      description:
        "Merge other open issues of the same agent into this pending, in-progress, or resolved one. Their conversations move onto this issue, its priority is raised to the highest among them, and they are kept with status 'merged'. Requires viewer access to the issue's agent.",
      successDescription: 'Successful Response',
    })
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
    .output(AgentConversationTicketResponseModelSchema),
  postV1ConvaiTriageTicketsAgentqaTicketIdTurnComments: oc
    .route({
      method: 'POST',
      path: '/v1/convai/triage-tickets/{agentqa_ticket_id}/turn-comments',
      summary: 'Add Turn Comment To Agent Conversation Ticket',
      description:
        "Append a turn-level comment to an agent issue. Requires viewer access to the issue's agent.",
      successDescription: 'Successful Response',
    })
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
    .output(AgentConversationTicketResponseModelSchema),
  getV1ConvaiPhoneNumbers: oc
    .route({
      method: 'GET',
      path: '/v1/convai/phone-numbers',
      tags: ['Agents Platform'],
      summary: 'List Phone Numbers',
      description: 'Retrieve all Phone Numbers',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        provider: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  TelephonyProviderSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Filter by telephony provider'),
          ),
        ),
        agent_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter by assigned agent ID'),
          ),
        ),
        branch_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter by assigned branch ID'),
          ),
        ),
      }),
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
    ),
  postV1ConvaiPhoneNumbers: oc
    .route({
      method: 'POST',
      path: '/v1/convai/phone-numbers',
      tags: ['Agents Platform'],
      summary: 'Import Phone Number',
      description: 'Import Phone Number from provider configuration (Twilio, Exotel, or SIP trunk)',
      successDescription: 'Successful Response',
    })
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
    .output(CreatePhoneNumberResponseModelSchema),
  getV1ConvaiPhoneNumbersPhoneNumberId: oc
    .route({
      method: 'GET',
      path: '/v1/convai/phone-numbers/{phone_number_id}',
      tags: ['Agents Platform'],
      summary: 'Get Phone Number',
      description: 'Retrieve Phone Number details by ID',
      successDescription: 'Successful Response',
    })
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
    ),
  deleteV1ConvaiPhoneNumbersPhoneNumberId: oc
    .route({
      method: 'DELETE',
      path: '/v1/convai/phone-numbers/{phone_number_id}',
      tags: ['Agents Platform'],
      summary: 'Delete Phone Number',
      description: 'Delete Phone Number by ID',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        phone_number_id: v.pipe(
          v.string(),
          v.description('The phone number ID. This is returned when a phone number is imported.'),
          v.metadata({ examples: ['TeaqRRdTcIfIu2i7BYfT'] }),
        ),
      }),
    )
    .output(v.any()),
  patchV1ConvaiPhoneNumbersPhoneNumberId: oc
    .route({
      method: 'PATCH',
      path: '/v1/convai/phone-numbers/{phone_number_id}',
      tags: ['Agents Platform'],
      summary: 'Update Phone Number',
      description: 'Update assigned agent of a phone number',
      successDescription: 'Successful Response',
    })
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
    ),
  getV1ConvaiV2PhoneNumbers: oc
    .route({
      method: 'GET',
      path: '/v1/convai/v2/phone-numbers',
      tags: ['Agents Platform'],
      summary: 'List Phone Numbers Page',
      description: 'Retrieve a page of Phone Numbers',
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
              '100',
            ),
            v.description('Number of phone numbers per page'),
            v.metadata({ default: 100 }),
          ),
        ),
        search: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(100)),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'Filter by phone number ID, label, or phone number. A phone number ID must match exactly; label and phone number matching is a case-insensitive substring.',
            ),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(100)),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter by label. Matching is a case-insensitive substring.'),
          ),
        ),
        phone_number: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(100)),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter by phone number'),
          ),
        ),
        provider: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  TelephonyProviderSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Filter by telephony provider'),
          ),
        ),
        supports_outbound: v.optional(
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
            v.description('Filter by whether the phone number can place outbound calls'),
          ),
        ),
        agent_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter by assigned agent ID'),
          ),
        ),
        branch_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter by assigned branch ID'),
          ),
        ),
        sort_by: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  PhoneNumberSortBySchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('The field to sort the results by'),
          ),
        ),
        sort_direction: v.optional(
          v.pipe(
            v.optional(SortDirectionSchema, 'asc'),
            v.description('The direction to sort the results'),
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(GetPhoneNumbersPageResponseModelSchema),
  getV1ConvaiPhoneNumbersPhoneNumberIdSipMessages: oc
    .route({
      method: 'GET',
      path: '/v1/convai/phone-numbers/{phone_number_id}/sip-messages',
      tags: ['Agents Platform'],
      summary: 'Get Sip Messages For A Phone Number',
      description: 'Get SIP messages for a phone number',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        phone_number_id: v.pipe(
          v.string(),
          v.description('The phone number ID. This is returned when a phone number is imported.'),
          v.metadata({ examples: ['TeaqRRdTcIfIu2i7BYfT'] }),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 20 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(20),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(GetSIPLogMessagesResponseSchema),
  postV1ConvaiLlmUsageCalculate: oc
    .route({
      method: 'POST',
      path: '/v1/convai/llm-usage/calculate',
      tags: ['Agents Platform'],
      summary: 'Calculate Expected Llm Usage',
      description:
        'Returns a list of LLM models and the expected cost for using them based on the provided values.',
      successDescription: 'Successful Response',
    })
    .input(LLMUsageCalculatorPublicRequestModelSchema)
    .output(LLMUsageCalculatorResponseModelSchema),
  getV1ConvaiLlmList: oc
    .route({
      method: 'GET',
      path: '/v1/convai/llm/list',
      tags: ['Agents Platform'],
      summary: 'List Available Llms',
      description:
        'Returns a list of available LLM models that can be used with agents, including their capabilities and any deprecation status. The response is filtered based on the data residency of the deployment and any compliance requirements (e.g. HIPAA) of the workspace subscription.',
      successDescription: 'Successful Response',
    })
    .output(LLMListResponseModelSchema),
  postV1ConvaiConversationsConversationIdFiles: oc
    .route({
      method: 'POST',
      path: '/v1/convai/conversations/{conversation_id}/files',
      tags: ['Agents Platform'],
      summary: 'Upload File',
      description:
        'Upload an image, PDF, or text file for a conversation. Returns a unique file ID that can be used to reference the file in the conversation.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ conversation_id: v.string() }))
    .output(ConvAIFileUploadResponseModelSchema),
  getV1ConvaiAnalyticsLiveCount: oc
    .route({
      method: 'GET',
      path: '/v1/convai/analytics/live-count',
      tags: ['Agents Platform'],
      summary: 'Get Live Count',
      description: 'Get the live count of the ongoing conversations.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        agent_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('The id of an agent to restrict the analytics to.'),
            v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
          ),
        ),
        agent_ids: v.optional(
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
                    v.maxLength(25),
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
              'Restrict analytics to the union of the given agents. Takes precedence over `agent_id` when both are supplied.',
            ),
            v.metadata({ examples: [['21m00Tcm4TlvDq8ikWAM']] }),
          ),
        ),
      }),
    )
    .output(GetLiveCountResponseSchema),
  getV1ConvaiKnowledgeBaseSummaries: oc
    .route({
      method: 'GET',
      path: '/v1/convai/knowledge-base/summaries',
      tags: ['Agents Platform'],
      summary: 'Get Knowledge Base Summaries By Ids',
      description: 'Gets multiple knowledge base document summaries by their IDs.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        document_ids: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.minLength(1),
            v.maxLength(100),
          ),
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
    ),
  getV1ConvaiKnowledgeBase: oc
    .route({
      method: 'GET',
      path: '/v1/convai/knowledge-base',
      tags: ['Agents Platform'],
      summary: 'Get Knowledge Base List',
      description: 'Get a list of available knowledge base documents',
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
              '30',
            ),
            v.description(
              'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
            ),
            v.metadata({ default: 30 }),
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
            v.description(
              'If specified, the endpoint returns only such knowledge base documents whose names start with this string.',
            ),
          ),
        ),
        show_only_owned_documents: v.optional(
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
              'If set to true, the endpoint will return only documents owned by you (and not shared from somebody else). Deprecated: use created_by_user_id instead.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        created_by_user_id: v.optional(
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
              "Filter documents by creator user ID. When set, only documents created by this user are returned. Takes precedence over show_only_owned_documents. Use '@me' to refer to the authenticated user.",
            ),
          ),
        ),
        types: v.optional(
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
                    v.array(KnowledgeBaseDocumentTypeSchema),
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
              'If present, the endpoint will return only documents of the given types.',
            ),
          ),
        ),
        parent_folder_id: v.optional(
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
              'If set, the endpoint will return only documents that are direct children of the given folder.',
            ),
          ),
        ),
        ancestor_folder_id: v.optional(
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
              'If set, the endpoint will return only documents that are descendants of the given folder.',
            ),
          ),
        ),
        folders_first: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Whether folders should be returned first in the list of documents.'),
          ),
        ),
        sort_direction: v.optional(
          v.pipe(
            v.optional(SortDirectionSchema, 'desc'),
            v.description('The direction to sort the results'),
          ),
        ),
        sort_by: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  KnowledgeBaseSortBySchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('The field to sort the results by'),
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(GetKnowledgeBaseListResponseModelSchema),
  postV1ConvaiKnowledgeBase: oc
    .route({
      method: 'POST',
      path: '/v1/convai/knowledge-base',
      tags: ['Agents Platform'],
      summary: 'Add To Knowledge Base',
      description:
        'Uploads a file or reference a webpage to use as part of the shared knowledge base',
      deprecated: true,
      successDescription: 'Successful Response',
    })
    .input(v.object({ agent_id: v.optional(v.optional(v.string(), '')) }))
    .output(AddKnowledgeBaseResponseModelSchema),
  postV1ConvaiKnowledgeBaseUrl: oc
    .route({
      method: 'POST',
      path: '/v1/convai/knowledge-base/url',
      tags: ['Agents Platform'],
      summary: 'Create Url Document',
      description: 'Create a knowledge base document generated by scraping the given webpage.',
      successDescription: 'Successful Response',
    })
    .input(BodyCreateURLDocumentV1ConvaiKnowledgeBaseUrlPostSchema)
    .output(AddKnowledgeBaseResponseModelSchema),
  getV1ConvaiKnowledgeBaseCrawl: oc
    .route({
      method: 'GET',
      path: '/v1/convai/knowledge-base/crawl',
      tags: ['Conversational AI'],
      summary: 'List Ongoing And Recent Crawl Jobs Created By A User',
      description: 'Get a list of ongoing and recent crawl jobs for the user.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        include_job_ids: v.optional(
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
            v.description('Ids of additional crawl jobs to retrieve'),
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
              '30',
            ),
            v.description(
              'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
            ),
            v.metadata({ default: 30 }),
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(ListCrawlJobsResponseModelSchema),
  postV1ConvaiKnowledgeBaseCrawl: oc
    .route({
      method: 'POST',
      path: '/v1/convai/knowledge-base/crawl',
      tags: ['Conversational AI'],
      summary: 'Create Crawl Job',
      description:
        'Create a crawl job to crawl the given URL with specified depth and page limits.',
      successDescription: 'Successful Response',
    })
    .input(BodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostSchema)
    .output(CreateCrawlJobResponseModelSchema),
  getV1ConvaiKnowledgeBaseCrawlCrawlJobId: oc
    .route({
      method: 'GET',
      path: '/v1/convai/knowledge-base/crawl/{crawl_job_id}',
      tags: ['Conversational AI'],
      summary: 'Get Crawl Job Details',
      description: 'Get details about a specific crawl job including status and progress.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        crawl_job_id: v.pipe(v.string(), v.description('The id of the crawl job to retrieve')),
      }),
    )
    .output(GetCrawlJobResponseModelSchema),
  postV1ConvaiKnowledgeBaseCrawlCrawlJobIdCancel: oc
    .route({
      method: 'POST',
      path: '/v1/convai/knowledge-base/crawl/{crawl_job_id}/cancel',
      tags: ['Conversational AI'],
      summary: 'Cancel Crawl Job',
      description: 'Cancel a crawl job and delete all associated documents and folders.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        crawl_job_id: v.pipe(v.string(), v.description('The id of the crawl job to retrieve')),
      }),
    )
    .output(v.any()),
  postV1ConvaiKnowledgeBaseFile: oc
    .route({
      method: 'POST',
      path: '/v1/convai/knowledge-base/file',
      tags: ['Agents Platform'],
      summary: 'Create File Document',
      description: 'Create a knowledge base document generated form the uploaded file.',
      successDescription: 'Successful Response',
    })
    .output(AddKnowledgeBaseResponseModelSchema),
  postV1ConvaiKnowledgeBaseText: oc
    .route({
      method: 'POST',
      path: '/v1/convai/knowledge-base/text',
      tags: ['Agents Platform'],
      summary: 'Create Text Document',
      description: 'Create a knowledge base document containing the provided text.',
      successDescription: 'Successful Response',
    })
    .input(BodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPostSchema)
    .output(AddKnowledgeBaseResponseModelSchema),
  postV1ConvaiKnowledgeBaseFolder: oc
    .route({
      method: 'POST',
      path: '/v1/convai/knowledge-base/folder',
      tags: ['Conversational AI'],
      summary: 'Create Folder',
      description: 'Create a folder used for grouping documents together.',
      successDescription: 'Successful Response',
    })
    .input(BodyCreateFolderV1ConvaiKnowledgeBaseFolderPostSchema)
    .output(AddKnowledgeBaseResponseModelSchema),
  getV1ConvaiKnowledgeBaseDocumentationId: oc
    .route({
      method: 'GET',
      path: '/v1/convai/knowledge-base/{documentation_id}',
      tags: ['Agents Platform'],
      summary: 'Get Documentation From Knowledge Base',
      description:
        "Get details about a specific documentation making up the agent's knowledge base",
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        documentation_id: v.pipe(
          v.string(),
          v.description(
            'The id of a document from the knowledge base. This is returned on document addition.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        agent_id: v.optional(v.optional(v.string(), '')),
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
    ),
  deleteV1ConvaiKnowledgeBaseDocumentationId: oc
    .route({
      method: 'DELETE',
      path: '/v1/convai/knowledge-base/{documentation_id}',
      tags: ['Agents Platform'],
      summary: 'Delete Knowledge Base Document Or Folder',
      description: 'Delete a document or folder from the knowledge base.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        documentation_id: v.pipe(
          v.string(),
          v.description(
            'The id of a document from the knowledge base. This is returned on document addition.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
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
            v.description(
              'If set to true, the document or folder will be deleted regardless of whether it is used by any agents and it will be removed from the dependent agents. For non-empty folders, this will also delete all child documents and folders.',
            ),
          ),
        ),
      }),
    )
    .output(v.any()),
  patchV1ConvaiKnowledgeBaseDocumentationId: oc
    .route({
      method: 'PATCH',
      path: '/v1/convai/knowledge-base/{documentation_id}',
      tags: ['Agents Platform'],
      summary: 'Update Document',
      description: 'Update the name, content and/or auto-sync settings of a document.',
      successDescription: 'Successful Response',
    })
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
        tighten_only: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              "Folders only. When true, items already in the folder are only tightened to stay at least as strict as the folder, and keep any setting that is stricter than the folder's. When false, they are set to exactly the folder's auto-sync settings. Ignored for externally synced folders, whose contents always follow the folder's schedule.",
            ),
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
    ),
  getV1ConvaiKnowledgeBaseDocumentationIdChunkingOverride: oc
    .route({
      method: 'GET',
      path: '/v1/convai/knowledge-base/{documentation_id}/chunking-override',
      tags: ['Agents Platform'],
      summary: 'Get Chunking Override',
      description: 'Get the stored and effective RAG chunking overrides for a document or folder.',
      successDescription: 'Successful Response',
    })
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
    .output(GetDocumentChunkingOverrideResponseModelSchema),
  patchV1ConvaiKnowledgeBaseDocumentationIdChunkingOverride: oc
    .route({
      method: 'PATCH',
      path: '/v1/convai/knowledge-base/{documentation_id}/chunking-override',
      tags: ['Agents Platform'],
      summary: 'Update Chunking Override',
      description: 'Set or clear the RAG chunking override for a document or folder.',
      successDescription: 'Successful Response',
    })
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
    .output(UpdateDocumentChunkingOverrideResponseModelSchema),
  patchV1ConvaiKnowledgeBaseDocumentationIdUpdateFile: oc
    .route({
      method: 'PATCH',
      path: '/v1/convai/knowledge-base/{documentation_id}/update-file',
      tags: ['Agents Platform'],
      summary: 'Update File Document',
      description:
        'Update the source file of a file document. The document name, content, and metadata are updated to reflect the new file. Any manual content edits will be overwritten.',
      successDescription: 'Successful Response',
    })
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
    ),
  getV1ConvaiKnowledgeBaseRagIndex: oc
    .route({
      method: 'GET',
      path: '/v1/convai/knowledge-base/rag-index',
      tags: ['Agents Platform'],
      summary: 'Get Rag Index Overview.',
      description:
        'Provides total size and other information of RAG indexes used by knowledgebase documents',
      successDescription: 'Successful Response',
    })
    .output(RAGIndexOverviewResponseModelSchema),
  postV1ConvaiKnowledgeBaseRagIndex: oc
    .route({
      method: 'POST',
      path: '/v1/convai/knowledge-base/rag-index',
      tags: ['Agents Platform'],
      summary: 'Compute Rag Indexes In Batch',
      description:
        'Retrieves and/or creates RAG indexes for multiple knowledge base documents in a single request. Maximum 100 items per request.',
      successDescription: 'Successful Response',
    })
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
    ),
  postV1ConvaiKnowledgeBaseDocumentationIdRefresh: oc
    .route({
      method: 'POST',
      path: '/v1/convai/knowledge-base/{documentation_id}/refresh',
      tags: ['Agents Platform'],
      summary: 'Refresh Url Document Content',
      description:
        'Manually refresh a URL document by re-fetching its content from the source URL.',
      successDescription: 'Successful Response',
    })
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
    ),
  getV1ConvaiKnowledgeBaseDocumentationIdRagIndex: oc
    .route({
      method: 'GET',
      path: '/v1/convai/knowledge-base/{documentation_id}/rag-index',
      tags: ['Agents Platform'],
      summary: 'Get Rag Indexes Of The Specified Knowledgebase Document.',
      description:
        'Provides information about all RAG indexes of the specified knowledgebase document.',
      successDescription: 'Successful Response',
    })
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
    .output(RAGDocumentIndexesResponseModelSchema),
  postV1ConvaiKnowledgeBaseDocumentationIdRagIndex: oc
    .route({
      method: 'POST',
      path: '/v1/convai/knowledge-base/{documentation_id}/rag-index',
      tags: ['Agents Platform'],
      summary: 'Compute Rag Index.',
      description:
        'In case the document is not RAG indexed, it triggers rag indexing task, otherwise it just returns the current status.',
      successDescription: 'Successful Response',
    })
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
    .output(RAGDocumentIndexResponseModelSchema),
  deleteV1ConvaiKnowledgeBaseDocumentationIdRagIndexRagIndexId: oc
    .route({
      method: 'DELETE',
      path: '/v1/convai/knowledge-base/{documentation_id}/rag-index/{rag_index_id}',
      tags: ['Agents Platform'],
      summary: 'Delete Rag Index.',
      description: 'Delete RAG index for the knowledgebase document.',
      successDescription: 'Successful Response',
    })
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
    .output(RAGDocumentIndexResponseModelSchema),
  getV1ConvaiKnowledgeBaseSearch: oc
    .route({
      method: 'GET',
      path: '/v1/convai/knowledge-base/search',
      tags: ['Agents Platform'],
      summary: 'Search Knowledge Base Content',
      description: 'Fuzzy text search over knowledge base document content',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        query: v.pipe(v.string(), v.description('The search query text')),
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
              '30',
            ),
            v.description(
              'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
            ),
            v.metadata({ default: 30 }),
          ),
        ),
        types: v.optional(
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
                    v.array(KnowledgeBaseDocumentTypeSchema),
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
              'If present, the endpoint will return only documents of the given types.',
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(KnowledgeBaseContentSearchResponseModelSchema),
  postV1ConvaiAgentsAgentIdKnowledgeBaseRagQuery: oc
    .route({
      method: 'POST',
      path: '/v1/convai/agents/{agent_id}/knowledge-base/rag-query',
      tags: ['Agents Platform'],
      summary: 'Query Agent Knowledge Base Rag',
      description:
        "Run one of the agent's exact knowledge base retrieval strategies for an ad-hoc request and return what the agent would retrieve: ranked chunks for semantic or keyword search, a document's content for cat, or the entries of a folder for ls. Read-only: no conversation is created. The response reflects current retrieval internals and may evolve.",
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        branch_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('The ID of the branch to use'),
            v.metadata({ examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'] }),
          ),
        ),
        strategy: v.optional(SearchStrategySchema),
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
        use_agent_defaults: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              "When true (the default), retrieval uses the agent's own RAG settings, reproducing exactly what the agent would retrieve. Set to false to retrieve with neutral default RAG settings instead (the agent's embedding model is always kept, since it determines which vector index exists). Useful for auditing the knowledge base independently of how a particular agent is tuned.",
            ),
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
    .output(AgentKnowledgeBaseRagQueryResponseModelSchema),
  getV1ConvaiKnowledgeBaseDocumentationIdDependentAgents: oc
    .route({
      method: 'GET',
      path: '/v1/convai/knowledge-base/{documentation_id}/dependent-agents',
      tags: ['Agents Platform'],
      summary: 'Get Dependent Agents List',
      description: 'Get a list of agents depending on this knowledge base document',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        documentation_id: v.pipe(
          v.string(),
          v.description(
            'The id of a document from the knowledge base. This is returned on document addition.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        dependent_type: v.optional(
          v.pipe(
            v.optional(KnowledgeBaseDependentTypeSchema, 'all'),
            v.description('Type of dependent agents to return.'),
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
              '30',
            ),
            v.description(
              'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
            ),
            v.metadata({ default: 30 }),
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(GetKnowledgeBaseDependentAgentsResponseModelSchema),
  postV1ConvaiKnowledgeBaseDependentAgents: oc
    .route({
      method: 'POST',
      path: '/v1/convai/knowledge-base/dependent-agents',
      tags: ['Agents Platform'],
      summary: 'Get Dependent Agents For Multiple Documents',
      description: 'Get a list of agents depending on any of the given knowledge base documents.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        dependent_type: v.optional(
          v.pipe(
            v.optional(KnowledgeBaseDependentTypeSchema, 'all'),
            v.description('Type of dependent agents to return.'),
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
              '30',
            ),
            v.description(
              'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
            ),
            v.metadata({ default: 30 }),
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
    .output(GetKnowledgeBaseDependentAgentsResponseModelSchema),
  getV1ConvaiKnowledgeBaseDocumentationIdContent: oc
    .route({
      method: 'GET',
      path: '/v1/convai/knowledge-base/{documentation_id}/content',
      tags: ['Agents Platform'],
      summary: 'Get Document Content',
      description: 'Get the entire content of a document from the knowledge base',
      successDescription: 'Streaming document content',
    })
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
    ),
  getV1ConvaiKnowledgeBaseDocumentationIdSourceFileUrl: oc
    .route({
      method: 'GET',
      path: '/v1/convai/knowledge-base/{documentation_id}/source-file-url',
      tags: ['Agents Platform'],
      summary: 'Get Document Source File Url',
      description:
        'Get a signed URL to download the original source file of a file-type document from the knowledge base',
      successDescription: 'Successful Response',
    })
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
    .output(KnowledgeBaseSourceFileUrlResponseModelSchema),
  getV1ConvaiKnowledgeBaseDocumentationIdChunkChunkId: oc
    .route({
      method: 'GET',
      path: '/v1/convai/knowledge-base/{documentation_id}/chunk/{chunk_id}',
      tags: ['Agents Platform'],
      summary: 'Get Documentation Chunk From Knowledge Base',
      description: 'Get details about a specific documentation part used by RAG.',
      successDescription: 'Successful Response',
    })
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
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  EmbeddingModelEnumSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('The embedding model used to retrieve the chunk.'),
            v.metadata({ examples: ['e5_mistral_7b_instruct', 'multilingual_e5_large_instruct'] }),
          ),
        ),
      }),
    )
    .output(KnowledgeBaseDocumentChunkResponseModelSchema),
  getV1ConvaiKnowledgeBaseDocumentationIdChunks: oc
    .route({
      method: 'GET',
      path: '/v1/convai/knowledge-base/{documentation_id}/chunks',
      tags: ['Agents Platform'],
      summary: 'Get All Rag Chunks For A Document',
      description: 'Get all RAG chunks for a specific knowledge base document.',
      successDescription: 'Successful Response',
    })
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
              '30',
            ),
            v.description(
              'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
            ),
            v.metadata({ default: 30 }),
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(KnowledgeBaseDocumentChunksResponseModelSchema),
  postV1ConvaiKnowledgeBaseDocumentIdMove: oc
    .route({
      method: 'POST',
      path: '/v1/convai/knowledge-base/{document_id}/move',
      tags: ['Conversational AI'],
      summary: 'Move Entity To Folder',
      description: 'Moves the entity from one folder to another.',
      successDescription: 'Successful Response',
    })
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
    ),
  postV1ConvaiKnowledgeBaseBulkMove: oc
    .route({
      method: 'POST',
      path: '/v1/convai/knowledge-base/bulk-move',
      tags: ['Conversational AI'],
      summary: 'Bulk Move Entities To Folder',
      description: 'Moves multiple entities from one folder to another.',
      successDescription: 'Successful Response',
    })
    .input(BodyBulkMoveEntitiesToFolderV1ConvaiKnowledgeBaseBulkMovePostSchema),
  postV1ConvaiKnowledgeBaseBulkDelete: oc
    .route({
      method: 'POST',
      path: '/v1/convai/knowledge-base/bulk-delete',
      tags: ['Agents Platform'],
      summary: 'Bulk Delete Knowledge Base Documents',
      description:
        'Delete multiple documents or folders from the knowledge base. Each id succeeds or fails independently.',
      successDescription: 'Successful Response',
    })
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
    ),
  getV1ConvaiAgentsAgentIdTopics: oc
    .route({
      method: 'GET',
      path: '/v1/convai/agents/{agent_id}/topics',
      tags: ['Agents Insights', 'Agents Platform'],
      summary: 'Get Agent Conversation Topics',
      description: 'Returns the latest topic discovery run results for a given agent.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        agent_id: v.pipe(v.string(), v.description('ID of the agent')),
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
                    v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                    v.maxValue(100),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Number of top-level topic groups to return.'),
          ),
        ),
        sort_by: v.optional(
          v.pipe(
            v.optional(TopicSortBySchema, 'conversations'),
            v.description(
              'Column to rank topics by. Use conversations for volume, sentiment with sort_direction=asc for the most negative topics, and frustration with sort_direction=desc for the most frustrated ones. Topics with no score are always ranked last.',
            ),
          ),
        ),
        sort_direction: v.optional(
          v.pipe(
            v.optional(SortDirectionSchema, 'desc'),
            v.description('Direction to sort topics.'),
          ),
        ),
        from_unix_secs: v.optional(
          v.pipe(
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
            v.description(
              'Start of the window to view topics for. When set with to_unix_secs, the completed daily topic-discovery runs in the range are aggregated together, so the window scopes the metrics as well as the topic set. Floored to the start of its UTC day because runs cover whole UTC days; aggregated_run_count reports how many runs were summed. Omit both bounds to get the single latest run.',
            ),
          ),
        ),
        to_unix_secs: v.optional(
          v.pipe(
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
            v.description('End of the window to view topics for.'),
          ),
        ),
        include_evaluation_criteria: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description(
              "Include the per-criteria evaluation breakdown on each topic's metrics. Pass false to drop it: it dominates the payload and the weighted success_rate is returned either way.",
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(GetAgentTopicsResponseModelSchema),
  getV1ConvaiTools: oc
    .route({
      method: 'GET',
      path: '/v1/convai/tools',
      tags: ['Agents Platform'],
      summary: 'Get Tools',
      description: 'Get all available tools in the workspace.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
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
            v.description(
              'If specified, the endpoint returns only tools whose names start with this string.',
            ),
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
                    v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                    v.maxValue(100),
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
              'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
            ),
          ),
        ),
        show_only_owned_documents: v.optional(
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
              'If set to true, the endpoint will return only tools owned by you (and not shared from somebody else). Deprecated: use created_by_user_id instead.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        created_by_user_id: v.optional(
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
              "Filter tools by creator user ID. When set, only tools created by this user are returned. Takes precedence over show_only_owned_documents. Use '@me' to refer to the authenticated user.",
            ),
          ),
        ),
        types: v.optional(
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
                    v.array(ToolTypeFilterSchema),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('If present, the endpoint will return only tools of the given types.'),
          ),
        ),
        sort_direction: v.optional(
          v.pipe(
            v.optional(SortDirectionSchema, 'desc'),
            v.description('The direction to sort the results'),
          ),
        ),
        sort_by: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  ToolSortBySchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('The field to sort the results by'),
          ),
        ),
        used_by_agent_id: v.optional(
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
              "Filter to tools referenced by this agent's main branch: tools attached to the agent, tools on authored workflow nodes, and tools referenced by procedures.",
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(ToolsResponseModelSchema),
  postV1ConvaiTools: oc
    .route({
      method: 'POST',
      path: '/v1/convai/tools',
      tags: ['Agents Platform'],
      summary: 'Add Tool',
      description: 'Add a new tool to the available tools in the workspace.',
      successDescription: 'Successful Response',
    })
    .input(ToolRequestModelSchema)
    .output(ToolResponseModelSchema),
  getV1ConvaiToolsToolId: oc
    .route({
      method: 'GET',
      path: '/v1/convai/tools/{tool_id}',
      tags: ['Agents Platform'],
      summary: 'Get Tool',
      description: 'Get tool that is available in the workspace.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        tool_id: v.pipe(v.string(), v.description('ID of the requested tool.')),
        environment: v.optional(
          v.pipe(
            v.optional(v.string(), 'production'),
            v.description(
              'Environment whose values are used when the MCP server URL, headers, or auth connection reference environment variables. Mirrors the environment a conversation would run in; defaults to production.',
            ),
          ),
        ),
      }),
    )
    .output(ToolResponseModelSchema),
  deleteV1ConvaiToolsToolId: oc
    .route({
      method: 'DELETE',
      path: '/v1/convai/tools/{tool_id}',
      tags: ['Agents Platform'],
      summary: 'Delete Tool',
      description: 'Delete tool from the workspace.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        tool_id: v.pipe(v.string(), v.description('ID of the requested tool.')),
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
            v.description(
              'If set to true, the tool will be deleted regardless of whether it is used by any agents and it will be removed from the dependent agents and branches.',
            ),
          ),
        ),
      }),
    )
    .output(v.any()),
  patchV1ConvaiToolsToolId: oc
    .route({
      method: 'PATCH',
      path: '/v1/convai/tools/{tool_id}',
      tags: ['Agents Platform'],
      summary: 'Update Tool',
      description: 'Update tool that is available in the workspace.',
      successDescription: 'Successful Response',
    })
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
    .output(ToolResponseModelSchema),
  getV1ConvaiToolsToolIdDependentAgents: oc
    .route({
      method: 'GET',
      path: '/v1/convai/tools/{tool_id}/dependent-agents',
      tags: ['Agents Platform'],
      summary: 'Get Dependent Agents List',
      description: 'Get a list of agents depending on this tool',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        tool_id: v.pipe(v.string(), v.description('ID of the requested tool.')),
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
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
              '30',
            ),
            v.description(
              'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
            ),
            v.metadata({ default: 30 }),
          ),
        ),
      }),
    )
    .output(GetToolDependentAgentsResponseModelSchema),
  getV1ConvaiToolsToolIdExecutions: oc
    .route({
      method: 'GET',
      path: '/v1/convai/tools/{tool_id}/executions',
      tags: ['Agents Platform'],
      summary: 'Get Tool Executions',
      description: 'Get paginated list of tool executions for a specific tool.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        tool_id: v.pipe(v.string(), v.description('ID of the requested tool.')),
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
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
              '30',
            ),
            v.description(
              'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
            ),
            v.metadata({ default: 30 }),
          ),
        ),
        is_error: v.optional(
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
            v.description('Filter by error status. If not provided, returns all executions.'),
          ),
        ),
        agent_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter by agent ID.'),
          ),
        ),
        branch_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter by agent branch ID.'),
          ),
        ),
        start_time: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Filter executions from this Unix timestamp (inclusive).'),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Filter executions until this Unix timestamp (inclusive).'),
          ),
        ),
      }),
    )
    .output(GetToolExecutionsPageResponseModelSchema),
  getV1ConvaiAnalysisItems: oc
    .route({
      method: 'GET',
      path: '/v1/convai/analysis-items',
      tags: ['Agents Platform'],
      summary: 'List Analysis Items',
      description: 'List analysis items available in the workspace.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        search: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(100)),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'If specified, only analysis items whose names start with this string are returned, ordered by relevance rather than sort_direction.',
            ),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.union([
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
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.null(),
                    ),
                  ]),
                ),
              ),
              '30',
            ),
            v.description(
              'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
            ),
            v.metadata({ default: 30 }),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  AnalysisItemKindSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('If specified, only analysis items of this kind are returned.'),
          ),
        ),
        analysis_item_ids: v.optional(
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
                    v.minLength(1),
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
            v.description('If specified, only analysis items with these IDs are returned.'),
          ),
        ),
        created_by_user_id: v.optional(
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
              "Filter by creator user ID. Use '@me' to refer to the authenticated user.",
            ),
          ),
        ),
        sort_direction: v.optional(
          v.pipe(
            v.optional(SortDirectionSchema, 'desc'),
            v.description('The direction to sort the results'),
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(AnalysisItemsResponseModelSchema),
  postV1ConvaiAnalysisItems: oc
    .route({
      method: 'POST',
      path: '/v1/convai/analysis-items',
      tags: ['Agents Platform'],
      summary: 'Create Analysis Item',
      description:
        'Create a new analysis item (evaluation criterion or data collection) in the workspace.',
      successDescription: 'Successful Response',
    })
    .input(
      v.pipe(
        v.union([UserEvaluationAnalysisItemSchema, UserDataCollectionAnalysisItemInputSchema]),
        v.description('Definition of the analysis item (evaluation or data collection).'),
      ),
    )
    .output(AnalysisItemResponseModelSchema),
  patchV1ConvaiAnalysisItemsAnalysisItemIdAttachments: oc
    .route({
      method: 'PATCH',
      path: '/v1/convai/analysis-items/{analysis_item_id}/attachments',
      tags: ['Agents Platform'],
      summary: 'Update Analysis Item Attachments',
      description: 'Attach or detach one analysis item on multiple agent branches.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        analysis_item_id: v.pipe(v.string(), v.description('ID of the requested analysis item.')),
        source: AnalysisItemSourceSchema,
        attach: v.optional(v.array(AnalysisItemAttachmentDestinationSchema)),
        detach: v.optional(v.array(AnalysisItemAttachmentDestinationSchema)),
      }),
    )
    .output(UpdateAnalysisItemAttachmentsResponseModelSchema),
  getV1ConvaiAnalysisItemsAnalysisItemId: oc
    .route({
      method: 'GET',
      path: '/v1/convai/analysis-items/{analysis_item_id}',
      tags: ['Agents Platform'],
      summary: 'Get Analysis Item',
      description: 'Get an analysis item available in the workspace.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        analysis_item_id: v.pipe(v.string(), v.description('ID of the requested analysis item.')),
      }),
    )
    .output(AnalysisItemResponseModelSchema),
  deleteV1ConvaiAnalysisItemsAnalysisItemId: oc
    .route({
      method: 'DELETE',
      path: '/v1/convai/analysis-items/{analysis_item_id}',
      tags: ['Agents Platform'],
      summary: 'Delete Analysis Item',
      description: 'Delete an analysis item and all of its versions from the workspace.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        analysis_item_id: v.pipe(v.string(), v.description('ID of the requested analysis item.')),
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
            v.description(
              'If set to true, the analysis item will be deleted regardless of whether it is used by any agents and it will be removed from the dependent agents and branches.',
            ),
          ),
        ),
      }),
    )
    .output(v.any()),
  patchV1ConvaiAnalysisItemsAnalysisItemId: oc
    .route({
      method: 'PATCH',
      path: '/v1/convai/analysis-items/{analysis_item_id}',
      tags: ['Agents Platform'],
      summary: 'Update Analysis Item',
      description: 'Update an analysis item. Publishes a new version when the content changes.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        analysis_item_id: v.pipe(v.string(), v.description('ID of the requested analysis item.')),
      }),
    )
    .output(AnalysisItemResponseModelSchema),
  getV1ConvaiAnalysisItemsAnalysisItemIdVersions: oc
    .route({
      method: 'GET',
      path: '/v1/convai/analysis-items/{analysis_item_id}/versions',
      tags: ['Agents Platform'],
      summary: 'List Analysis Item Versions',
      description: 'List the published versions of an analysis item, newest first.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        analysis_item_id: v.pipe(v.string(), v.description('ID of the requested analysis item.')),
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
              '30',
            ),
            v.description(
              'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
            ),
            v.metadata({ default: 30 }),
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(AnalysisItemVersionsResponseModelSchema),
  postV1ConvaiAnalysisItemsAnalysisItemIdCopy: oc
    .route({
      method: 'POST',
      path: '/v1/convai/analysis-items/{analysis_item_id}/copy',
      tags: ['Agents Platform'],
      summary: 'Copy Analysis Item',
      description: "Create a new analysis item from this item's current definition.",
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        analysis_item_id: v.pipe(v.string(), v.description('ID of the requested analysis item.')),
      }),
    )
    .output(AnalysisItemResponseModelSchema),
  getV1ConvaiAnalysisItemsAnalysisItemIdDependentAgents: oc
    .route({
      method: 'GET',
      path: '/v1/convai/analysis-items/{analysis_item_id}/dependent-agents',
      tags: ['Agents Platform'],
      summary: 'Get Analysis Item Dependent Agents',
      description: 'Get a list of agents (and branches) that reference this analysis item.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        analysis_item_id: v.pipe(v.string(), v.description('ID of the requested analysis item.')),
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
              '30',
            ),
            v.description(
              'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
            ),
            v.metadata({ default: 30 }),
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(GetAnalysisItemDependentAgentsResponseModelSchema),
  getV1ConvaiSettings: oc
    .route({
      method: 'GET',
      path: '/v1/convai/settings',
      tags: ['Agents Platform'],
      summary: 'Get Convai Settings',
      description: 'Retrieve Convai settings for the workspace',
      successDescription: 'Successful Response',
    })
    .output(GetConvAISettingsResponseModelSchema),
  patchV1ConvaiSettings: oc
    .route({
      method: 'PATCH',
      path: '/v1/convai/settings',
      tags: ['Agents Platform'],
      summary: 'Update Convai Settings',
      description: 'Update Convai settings for the workspace',
      successDescription: 'Successful Response',
    })
    .input(PatchConvAISettingsRequestSchema)
    .output(GetConvAISettingsResponseModelSchema),
  getV1ConvaiSettingsDashboard: oc
    .route({
      method: 'GET',
      path: '/v1/convai/settings/dashboard',
      tags: ['Agents Platform'],
      summary: 'Get Convai Dashboard Settings',
      description: 'Retrieve Convai dashboard settings for the workspace',
      successDescription: 'Successful Response',
    })
    .output(GetConvAIDashboardSettingsResponseModelSchema),
  patchV1ConvaiSettingsDashboard: oc
    .route({
      method: 'PATCH',
      path: '/v1/convai/settings/dashboard',
      tags: ['Agents Platform'],
      summary: 'Update Convai Dashboard Settings',
      description: 'Update Convai dashboard settings for the workspace',
      successDescription: 'Successful Response',
    })
    .input(PatchConvAIDashboardSettingsRequestSchema)
    .output(GetConvAIDashboardSettingsResponseModelSchema),
  getV1ConvaiSecrets: oc
    .route({
      method: 'GET',
      path: '/v1/convai/secrets',
      tags: ['Agents Platform'],
      summary: 'Get Convai Workspace Secrets',
      description: 'Get all workspace secrets for the user',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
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
                    v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                    v.maxValue(100),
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
              'How many documents to return at maximum. Can not exceed 100. If not provided, returns all secrets.',
            ),
          ),
        ),
        dependency_limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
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
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description(
              'Maximum number of dependent resources (tools, agents, phone numbers) to return per secret. Can not exceed 100.',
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
            v.description('If specified, returns only secrets whose names start with this string.'),
          ),
        ),
        include_dependencies: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description(
              'Whether to return the resources that use each secret. If false, used_by is empty and the list returns much faster for workspaces with many secrets.',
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(GetWorkspaceSecretsResponseModelSchema),
  postV1ConvaiSecrets: oc
    .route({
      method: 'POST',
      path: '/v1/convai/secrets',
      tags: ['Agents Platform'],
      summary: 'Create Convai Workspace Secret',
      description: 'Create a new secret for the workspace',
      successDescription: 'Successful Response',
    })
    .input(PostWorkspaceSecretRequestSchema)
    .output(PostWorkspaceSecretResponseModelSchema),
  getV1ConvaiSecretsSecretId: oc
    .route({
      method: 'GET',
      path: '/v1/convai/secrets/{secret_id}',
      tags: ['Agents Platform'],
      summary: 'Get Convai Workspace Secret',
      description: 'Get a workspace secret by ID',
      successDescription: 'Successful Response',
    })
    .input(v.object({ secret_id: v.string() }))
    .output(ConvAIWorkspaceStoredSecretConfigSchema),
  deleteV1ConvaiSecretsSecretId: oc
    .route({
      method: 'DELETE',
      path: '/v1/convai/secrets/{secret_id}',
      tags: ['Agents Platform'],
      summary: 'Delete Convai Workspace Secret',
      description: "Delete a workspace secret if it's not in use",
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(v.object({ secret_id: v.string() })),
  patchV1ConvaiSecretsSecretId: oc
    .route({
      method: 'PATCH',
      path: '/v1/convai/secrets/{secret_id}',
      tags: ['Agents Platform'],
      summary: 'Update Convai Workspace Secret',
      description: 'Update an existing secret for the workspace',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        secret_id: v.string(),
        type: v.literal('update'),
        name: v.string(),
        value: v.string(),
      }),
    )
    .output(PostWorkspaceSecretResponseModelSchema),
  getV1ConvaiSecretsSecretIdDependenciesResourceType: oc
    .route({
      method: 'GET',
      path: '/v1/convai/secrets/{secret_id}/dependencies/{resource_type}',
      tags: ['Agents Platform'],
      summary: 'Get Secret Dependencies By Type',
      description:
        'Get paginated list of resources that depend on a specific secret, filtered by resource type.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        secret_id: v.string(),
        resource_type: SecretDependencyResourceTypeSchema,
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
            v.description('How many dependency items to return per page.'),
            v.metadata({ default: 20 }),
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(GetSecretDependenciesResponseModelSchema),
  postV1ConvaiBatchCallingSubmit: oc
    .route({
      method: 'POST',
      path: '/v1/convai/batch-calling/submit',
      tags: ['Agents Platform'],
      summary: 'Submit A Batch Call Request.',
      description: 'Submit a batch call request to schedule calls for multiple recipients.',
      successDescription: 'Successful Response',
    })
    .input(BodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPostSchema)
    .output(BatchCallResponseSchema),
  getV1ConvaiBatchCallingWorkspace: oc
    .route({
      method: 'GET',
      path: '/v1/convai/batch-calling/workspace',
      tags: ['Agents Platform'],
      summary: 'Get All Batch Calls For A Workspace.',
      description: 'Get all batch calls for the current workspace.',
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
        last_doc: v.optional(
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
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter batch calls to a single agent.'),
          ),
        ),
      }),
    )
    .output(WorkspaceBatchCallsResponseSchema),
  getV1ConvaiBatchCallingBatchId: oc
    .route({
      method: 'GET',
      path: '/v1/convai/batch-calling/{batch_id}',
      tags: ['Agents Platform'],
      summary: 'Get A Batch Call By Id.',
      description: 'Get detailed information about a batch call including all recipients.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ batch_id: v.string() }))
    .output(BatchCallDetailedResponseSchema),
  deleteV1ConvaiBatchCallingBatchId: oc
    .route({
      method: 'DELETE',
      path: '/v1/convai/batch-calling/{batch_id}',
      tags: ['Agents Platform'],
      summary: 'Delete A Batch Call.',
      description:
        'Permanently delete a batch call and all recipient records. Conversations remain in history.',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(v.object({ batch_id: v.string() })),
  postV1ConvaiBatchCallingBatchIdCancel: oc
    .route({
      method: 'POST',
      path: '/v1/convai/batch-calling/{batch_id}/cancel',
      tags: ['Agents Platform'],
      summary: 'Cancel A Batch Call.',
      description: 'Cancel a running batch call and set all recipients to cancelled status.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ batch_id: v.string() }))
    .output(BatchCallResponseSchema),
  postV1ConvaiBatchCallingBatchIdRetry: oc
    .route({
      method: 'POST',
      path: '/v1/convai/batch-calling/{batch_id}/retry',
      tags: ['Agents Platform'],
      summary: 'Retry A Batch Call.',
      description: 'Retry a batch call, calling failed and no-response recipients again.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ batch_id: v.string() }))
    .output(BatchCallResponseSchema),
  getV1ConvaiBatchCallingBatchIdExport: oc
    .route({
      method: 'GET',
      path: '/v1/convai/batch-calling/{batch_id}/export',
      tags: ['Agents Platform'],
      summary: 'Export Batch Call Results',
      description:
        'Download all recipients and conversation results for a batch call as CSV, including calls that are still in progress.',
      successDescription: 'Batch call results CSV.',
    })
    .input(
      v.object({
        batch_id: v.string(),
        limit: v.optional(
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
            v.description(
              'Only export the first N recipients; used to preview the columns. Omit to export every recipient.',
            ),
          ),
        ),
      }),
    ),
  postV1ConvaiSipTrunkOutboundCall: oc
    .route({
      method: 'POST',
      path: '/v1/convai/sip-trunk/outbound-call',
      tags: ['Agents Platform'],
      summary: 'Handle An Outbound Call Via Sip Trunk',
      description: 'Handle an outbound call via SIP trunk',
      successDescription: 'Successful Response',
    })
    .input(BodyHandleAnOutboundCallViaSIPTrunkV1ConvaiSipTrunkOutboundCallPostSchema)
    .output(SIPTrunkOutboundCallResponseSchema),
  getV1ConvaiMcpServers: oc
    .route({
      method: 'GET',
      path: '/v1/convai/mcp-servers',
      tags: ['Agents Platform'],
      summary: 'List Mcp Servers',
      description: 'Retrieve all MCP server configurations available in the workspace.',
      successDescription: 'Successful Response',
    })
    .output(MCPServersResponseModelSchema),
  postV1ConvaiMcpServers: oc
    .route({
      method: 'POST',
      path: '/v1/convai/mcp-servers',
      tags: ['Agents Platform'],
      summary: 'Create Mcp Server',
      description: 'Create a new MCP server configuration in the workspace.',
      successDescription: 'Successful Response',
    })
    .input(MCPServerRequestModelSchema)
    .output(MCPServerResponseModelSchema),
  getV1ConvaiMcpServersMcpServerId: oc
    .route({
      method: 'GET',
      path: '/v1/convai/mcp-servers/{mcp_server_id}',
      tags: ['Agents Platform'],
      summary: 'Get Mcp Server',
      description: 'Retrieve a specific MCP server configuration from the workspace.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ mcp_server_id: v.pipe(v.string(), v.description('ID of the MCP Server.')) }))
    .output(MCPServerResponseModelSchema),
  deleteV1ConvaiMcpServersMcpServerId: oc
    .route({
      method: 'DELETE',
      path: '/v1/convai/mcp-servers/{mcp_server_id}',
      tags: ['Agents Platform'],
      summary: 'Delete Mcp Server',
      description: 'Delete a specific MCP server configuration from the workspace.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ mcp_server_id: v.pipe(v.string(), v.description('ID of the MCP Server.')) }))
    .output(v.any()),
  patchV1ConvaiMcpServersMcpServerId: oc
    .route({
      method: 'PATCH',
      path: '/v1/convai/mcp-servers/{mcp_server_id}',
      tags: ['Agents Platform'],
      summary: 'Update Mcp Server Configuration',
      description: 'Update the configuration settings for an MCP server.',
      successDescription: 'Successful Response',
    })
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
    .output(MCPServerResponseModelSchema),
  getV1ConvaiMcpServersMcpServerIdTools: oc
    .route({
      method: 'GET',
      path: '/v1/convai/mcp-servers/{mcp_server_id}/tools',
      tags: ['Agents Platform'],
      summary: 'List Mcp Server Tools',
      description: 'Retrieve all tools available for a specific MCP server configuration.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        mcp_server_id: v.pipe(v.string(), v.description('ID of the MCP Server.')),
        environment: v.optional(
          v.pipe(
            v.optional(v.string(), 'production'),
            v.description(
              'Environment whose values are used when the MCP server URL, headers, or auth connection reference environment variables. Mirrors the environment a conversation would run in; defaults to production.',
            ),
          ),
        ),
      }),
    )
    .output(ListMCPToolsResponseModelSchema),
  patchV1ConvaiMcpServersMcpServerIdApprovalPolicy: oc
    .route({
      method: 'PATCH',
      path: '/v1/convai/mcp-servers/{mcp_server_id}/approval-policy',
      tags: ['Agents Platform'],
      summary: 'Update Mcp Server Approval Policy',
      description:
        'Update the approval policy configuration for an MCP server. DEPRECATED: Use PATCH /mcp-servers/{id} endpoint instead.',
      deprecated: true,
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        mcp_server_id: v.pipe(v.string(), v.description('ID of the MCP Server.')),
        approval_policy: MCPApprovalPolicySchema,
      }),
    )
    .output(MCPServerResponseModelSchema),
  postV1ConvaiMcpServersMcpServerIdToolApprovals: oc
    .route({
      method: 'POST',
      path: '/v1/convai/mcp-servers/{mcp_server_id}/tool-approvals',
      tags: ['Agents Platform'],
      summary: 'Create Mcp Server Tool Approval',
      description: 'Add approval for a specific MCP tool when using per-tool approval mode.',
      successDescription: 'Successful Response',
    })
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
        approval_policy: v.optional(MCPToolApprovalPolicySchema),
      }),
    )
    .output(MCPServerResponseModelSchema),
  deleteV1ConvaiMcpServersMcpServerIdToolApprovalsToolName: oc
    .route({
      method: 'DELETE',
      path: '/v1/convai/mcp-servers/{mcp_server_id}/tool-approvals/{tool_name}',
      tags: ['Agents Platform'],
      summary: 'Delete Mcp Server Tool Approval',
      description: 'Remove approval for a specific MCP tool when using per-tool approval mode.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        mcp_server_id: v.pipe(v.string(), v.description('ID of the MCP Server.')),
        tool_name: v.pipe(
          v.string(),
          v.description('Name of the MCP tool to remove approval for.'),
        ),
      }),
    )
    .output(MCPServerResponseModelSchema),
  postV1ConvaiMcpServersMcpServerIdToolConfigs: oc
    .route({
      method: 'POST',
      path: '/v1/convai/mcp-servers/{mcp_server_id}/tool-configs',
      tags: ['Agents Platform'],
      summary: 'Create Mcp Tool Configuration Override',
      description: 'Create configuration overrides for a specific MCP tool.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        mcp_server_id: v.pipe(v.string(), v.description('ID of the MCP Server.')),
        environment: v.optional(
          v.pipe(
            v.optional(v.string(), 'production'),
            v.description(
              'Environment whose values are used when the MCP server URL, headers, or auth connection reference environment variables. Mirrors the environment a conversation would run in; defaults to production.',
            ),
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
    .output(MCPServerResponseModelSchema),
  getV1ConvaiMcpServersMcpServerIdToolConfigsToolName: oc
    .route({
      method: 'GET',
      path: '/v1/convai/mcp-servers/{mcp_server_id}/tool-configs/{tool_name}',
      tags: ['Agents Platform'],
      summary: 'Get Mcp Tool Configuration Override',
      description: 'Retrieve configuration overrides for a specific MCP tool.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        mcp_server_id: v.pipe(v.string(), v.description('ID of the MCP Server.')),
        tool_name: v.pipe(
          v.string(),
          v.description('Name of the MCP tool to retrieve config overrides for.'),
        ),
      }),
    )
    .output(MCPToolConfigOverrideOutputSchema),
  deleteV1ConvaiMcpServersMcpServerIdToolConfigsToolName: oc
    .route({
      method: 'DELETE',
      path: '/v1/convai/mcp-servers/{mcp_server_id}/tool-configs/{tool_name}',
      tags: ['Agents Platform'],
      summary: 'Delete Mcp Tool Configuration Override',
      description: 'Remove configuration overrides for a specific MCP tool.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        mcp_server_id: v.pipe(v.string(), v.description('ID of the MCP Server.')),
        tool_name: v.pipe(
          v.string(),
          v.description('Name of the MCP tool to remove config overrides for.'),
        ),
      }),
    )
    .output(MCPServerResponseModelSchema),
  patchV1ConvaiMcpServersMcpServerIdToolConfigsToolName: oc
    .route({
      method: 'PATCH',
      path: '/v1/convai/mcp-servers/{mcp_server_id}/tool-configs/{tool_name}',
      tags: ['Agents Platform'],
      summary: 'Update Mcp Tool Configuration Override',
      description: 'Update configuration overrides for a specific MCP tool.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        mcp_server_id: v.pipe(v.string(), v.description('ID of the MCP Server.')),
        tool_name: v.pipe(
          v.string(),
          v.description('Name of the MCP tool to update config overrides for.'),
        ),
        environment: v.optional(
          v.pipe(
            v.optional(v.string(), 'production'),
            v.description(
              'Environment whose values are used when the MCP server URL, headers, or auth connection reference environment variables. Mirrors the environment a conversation would run in; defaults to production.',
            ),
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
    .output(MCPServerResponseModelSchema),
  getV1ConvaiWhatsappAccountsPhoneNumberId: oc
    .route({
      method: 'GET',
      path: '/v1/convai/whatsapp-accounts/{phone_number_id}',
      tags: ['Agents Platform'],
      summary: 'Get Whatsapp Account',
      description: 'Get a WhatsApp account',
      successDescription: 'Successful Response',
    })
    .input(v.object({ phone_number_id: v.string() }))
    .output(GetWhatsAppAccountResponseSchema),
  deleteV1ConvaiWhatsappAccountsPhoneNumberId: oc
    .route({
      method: 'DELETE',
      path: '/v1/convai/whatsapp-accounts/{phone_number_id}',
      tags: ['Agents Platform'],
      summary: 'Delete Whatsapp Account',
      description: 'Delete a WhatsApp account',
      successDescription: 'Successful Response',
    })
    .input(v.object({ phone_number_id: v.string() }))
    .output(v.any()),
  patchV1ConvaiWhatsappAccountsPhoneNumberId: oc
    .route({
      method: 'PATCH',
      path: '/v1/convai/whatsapp-accounts/{phone_number_id}',
      tags: ['Agents Platform'],
      summary: 'Update Whatsapp Account',
      description: 'Update a WhatsApp account',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        phone_number_id: v.string(),
        assigned_agent_id: v.optional(v.union([v.string(), v.null()])),
        enable_messaging: v.optional(v.union([v.boolean(), v.null()])),
        enable_audio_message_response: v.optional(v.union([v.boolean(), v.null()])),
        enable_typing_indicator: v.optional(v.union([v.boolean(), v.null()])),
      }),
    )
    .output(v.any()),
  getV1ConvaiWhatsappAccounts: oc
    .route({
      method: 'GET',
      path: '/v1/convai/whatsapp-accounts',
      tags: ['Agents Platform'],
      summary: 'List Whatsapp Accounts',
      description: 'List all WhatsApp accounts',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        agent_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter by assigned agent ID'),
          ),
        ),
      }),
    )
    .output(ListWhatsAppAccountsResponseSchema),
  getV1ConvaiAgentsAgentIdBranches: oc
    .route({
      method: 'GET',
      path: '/v1/convai/agents/{agent_id}/branches',
      tags: ['Agents Platform'],
      summary: 'List Agent Branches',
      description: 'Returns a list of branches an agent has',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        include_archived: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Whether archived branches should be included'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', exclusiveMinimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.gtValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.description('How many results at most should be returned'),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 1000000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(1000000),
              ),
              '1',
            ),
            v.description(
              'Page number, starting at 1. Each page holds up to `limit` branches, and `meta.total` in the response is the number of branches across all pages.',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        include_commit_status: v.optional(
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
              'Whether to compute how far each branch has diverged from its base branch: the branch it was created from, or the branch it is kept in sync with while `auto_rebase` is on (commits_ahead/commits_behind). This walks the version DAG of every branch, so it is slow on agents with long histories and is off by default, leaving those fields null.',
            ),
          ),
        ),
      }),
    )
    .output(ListResponseAgentBranchSummarySchema),
  postV1ConvaiAgentsAgentIdBranches: oc
    .route({
      method: 'POST',
      path: '/v1/convai/agents/{agent_id}/branches',
      tags: ['Agents Platform'],
      summary: 'Create A New Branch',
      description: 'Create a new branch from a given version of any branch',
      successDescription: 'Successful Response',
    })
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
        include_draft: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              "When true, the new branch uses the caller's draft procedure set instead of the branch tip. Requires parent_version_id to be the branch tip.",
            ),
          ),
        ),
      }),
    )
    .output(CreateAgentBranchResponseModelSchema),
  getV1ConvaiAgentsAgentIdBranchesBranchId: oc
    .route({
      method: 'GET',
      path: '/v1/convai/agents/{agent_id}/branches/{branch_id}',
      tags: ['Agents Platform'],
      summary: 'Get Agent Branch',
      description: 'Get information about a single agent branch',
      successDescription: 'Successful Response',
    })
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
    .output(AgentBranchResponseSchema),
  patchV1ConvaiAgentsAgentIdBranchesBranchId: oc
    .route({
      method: 'PATCH',
      path: '/v1/convai/agents/{agent_id}/branches/{branch_id}',
      tags: ['Agents Platform'],
      summary: 'Update Agent Branch',
      description:
        'Update agent branch properties such as name, description, archiving status, protection level, auto-rebase, and the branch it is kept in sync with',
      successDescription: 'Successful Response',
    })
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
    .output(AgentBranchResponseSchema),
  getV1ConvaiAgentsAgentIdVersionsVersionId: oc
    .route({
      method: 'GET',
      path: '/v1/convai/agents/{agent_id}/versions/{version_id}',
      tags: ['Agents Platform'],
      summary: 'Get Agent Version Metadata',
      description: 'Get metadata for a specific agent version',
      successDescription: 'Successful Response',
    })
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
    .output(AgentVersionMetadataSchema),
  getV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePreview: oc
    .route({
      method: 'GET',
      path: '/v1/convai/agents/{agent_id}/branches/{source_branch_id}/merge-preview',
      tags: ['Agents Platform'],
      summary: 'Preview Merged Configuration',
      description:
        'Returns the result of merging the source branch into the target branch without performing the merge. When `conflicts` is not empty, the merge itself is rejected unless `conflict_resolutions` settles every conflict or `force` is set; until then the returned configuration shows one side of each conflict only as a placeholder.',
      successDescription: 'Successful Response',
    })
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
            v.description(
              "When true, the preview keeps the source branch's value for every conflict, as a merge with `force` does. Without it, a merge with conflicts needs `conflict_resolutions`.",
            ),
          ),
        ),
        include_procedure_generated_workflow_elements: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description(
              'Whether to include the workflow nodes and edges generated from structured procedures. When false, the workflow contains only authored elements.',
            ),
          ),
        ),
      }),
    )
    .output(MergePreviewResponseModelSchema),
  postV1ConvaiAgentsAgentIdBranchesSourceBranchIdMerge: oc
    .route({
      method: 'POST',
      path: '/v1/convai/agents/{agent_id}/branches/{source_branch_id}/merge',
      tags: ['Agents Platform'],
      summary: 'Merge A Branch Into A Target Branch',
      description:
        'Merge a branch into a target branch. If both branches changed the same field, the merge returns 409 unless `conflict_resolutions` settles every conflict the merge preview reports, or `force` is set.',
      successDescription: 'Successful Response',
    })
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
        archive_source_branch: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description('Whether to archive the source branch after merging'),
          ),
        ),
        force: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              "Keep the source branch's value for every conflict instead of sending `conflict_resolutions`",
            ),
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
    .output(v.any()),
  getV1ConvaiAgentsAgentIdBranchesBranchIdRebasePreview: oc
    .route({
      method: 'GET',
      path: '/v1/convai/agents/{agent_id}/branches/{branch_id}/rebase-preview',
      tags: ['Agents Platform'],
      summary: 'Preview Rebased Configuration',
      description:
        "Returns the result of pulling changes from a source branch (defaults to main) into the given branch without performing it. When `conflicts` is not empty, the rebase itself is rejected unless `conflict_resolutions` settles every conflict; until then the returned configuration keeps the given branch's side of each conflict.",
      successDescription: 'Successful Response',
    })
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
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              "The ID of the branch to pull changes from. Defaults to the agent's main branch.",
            ),
            v.metadata({ examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'] }),
          ),
        ),
        include_procedure_generated_workflow_elements: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description(
              'Whether to include the workflow nodes and edges generated from structured procedures. When false, the workflow contains only authored elements.',
            ),
          ),
        ),
      }),
    )
    .output(MergePreviewResponseModelSchema),
  postV1ConvaiAgentsAgentIdBranchesBranchIdRebase: oc
    .route({
      method: 'POST',
      path: '/v1/convai/agents/{agent_id}/branches/{branch_id}/rebase',
      tags: ['Agents Platform'],
      summary: 'Rebase A Branch Onto Main',
      description:
        'Pull changes from a source branch (defaults to main) into this branch as a new version. If both branches changed the same field, the rebase returns 409 unless `conflict_resolutions` settles every conflict the rebase preview reports. Callers with only propose access can pull into their own branch from its parent branch (their default source).',
      successDescription: 'Successful Response',
    })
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
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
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
    .output(v.any()),
  getV1ConvaiAgentsAgentIdDeployments: oc
    .route({
      method: 'GET',
      path: '/v1/convai/agents/{agent_id}/deployments',
      tags: ['Agents Platform'],
      summary: 'List Agent Deployments',
      description: 'List the traffic split history of an agent, newest first',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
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
            v.description('Page number, starting at 1'),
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
              '30',
            ),
            v.description('How many results at most should be returned'),
            v.metadata({ default: 30 }),
          ),
        ),
      }),
    )
    .output(ListResponseAgentDeploymentHistoryItemSchema),
  postV1ConvaiAgentsAgentIdDeployments: oc
    .route({
      method: 'POST',
      path: '/v1/convai/agents/{agent_id}/deployments',
      tags: ['Agents Platform'],
      summary: 'Create Or Update Deployments',
      description: 'Create a new deployment for an agent',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        deployment_request: AgentDeploymentRequestSchema,
      }),
    )
    .output(AgentDeploymentResponseSchema),
  postV1ConvaiAgentsAgentIdDrafts: oc
    .route({
      method: 'POST',
      path: '/v1/convai/agents/{agent_id}/drafts',
      tags: ['Agents Platform'],
      summary: 'Create Agent Draft',
      description: 'Create a new draft for an agent',
      successDescription: 'Successful Response',
    })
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
        workflow: AgentWorkflowRequestModelSchema,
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
    .output(v.any()),
  deleteV1ConvaiAgentsAgentIdDrafts: oc
    .route({
      method: 'DELETE',
      path: '/v1/convai/agents/{agent_id}/drafts',
      tags: ['Agents Platform'],
      summary: 'Delete Agent Draft',
      description: 'Delete a draft for an agent',
      successDescription: 'Successful Response',
    })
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
    .output(v.any()),
  getV1ConvaiAgentsAgentIdMergeProposals: oc
    .route({
      method: 'GET',
      path: '/v1/convai/agents/{agent_id}/merge-proposals',
      tags: ['Agents Platform'],
      summary: 'List Proposals',
      description: 'List the proposals for an agent, newest first.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        status: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  MergeProposalStatusSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Only return proposals with this status.'),
          ),
        ),
        source_branch_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Only return proposals with this source branch.'),
          ),
        ),
        target_branch_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Only return proposals with this target branch.'),
          ),
        ),
        search: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(140)),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Case-insensitive substring match over title and description.'),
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
              '100',
            ),
            v.description('How many results at most should be returned'),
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(PaginatedResultAgentMergeProposalResponseSchema),
  postV1ConvaiAgentsAgentIdMergeProposals: oc
    .route({
      method: 'POST',
      path: '/v1/convai/agents/{agent_id}/merge-proposals',
      tags: ['Agents Platform'],
      summary: 'Create A Merge Proposal',
      description:
        'Create a request to merge a source branch into a target branch. Callers with only propose access can open a proposal from a branch they own into its parent. Merging requires write access to the target branch.',
      successDescription: 'Successful Response',
    })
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
        description: v.optional(
          v.pipe(
            v.optional(v.pipe(v.string(), v.maxCodePoints(4096)), ''),
            v.description('Optional longer description for reviewers.'),
          ),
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
    .output(CreateAgentMergeProposalResponseModelSchema),
  getV1ConvaiAgentsAgentIdMergeProposalsMergeProposalId: oc
    .route({
      method: 'GET',
      path: '/v1/convai/agents/{agent_id}/merge-proposals/{merge_proposal_id}',
      tags: ['Agents Platform'],
      summary: 'Get A Merge Proposal',
      description: 'Get a single merge_proposal.',
      successDescription: 'Successful Response',
    })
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
    .output(AgentMergeProposalResponseSchema),
  patchV1ConvaiAgentsAgentIdMergeProposalsMergeProposalId: oc
    .route({
      method: 'PATCH',
      path: '/v1/convai/agents/{agent_id}/merge-proposals/{merge_proposal_id}',
      tags: ['Agents Platform'],
      summary: 'Update A Merge Proposal',
      description:
        "Edit an open merge_proposal's title or description, or close it. The author closing it is recorded as withdrawn; anyone else as rejected.",
      successDescription: 'Successful Response',
    })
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
        close: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description('When true, close the merge_proposal without merging.'),
          ),
        ),
      }),
    )
    .output(AgentMergeProposalResponseSchema),
  postV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviews: oc
    .route({
      method: 'POST',
      path: '/v1/convai/agents/{agent_id}/merge-proposals/{merge_proposal_id}/reviews',
      tags: ['Agents Platform'],
      summary: 'Review A Merge Proposal',
      description:
        "Approve a merge_proposal or request changes on it. A user's latest review replaces their previous one. Non-admins need an approval from another user before the merge is allowed.",
      successDescription: 'Successful Response',
    })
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
        state: MergeProposalReviewStateSchema,
        comment: v.optional(
          v.pipe(
            v.optional(v.pipe(v.string(), v.maxCodePoints(4096)), ''),
            v.description('Optional comment to leave with the review.'),
          ),
        ),
      }),
    )
    .output(AgentMergeProposalResponseSchema),
  postV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdComments: oc
    .route({
      method: 'POST',
      path: '/v1/convai/agents/{agent_id}/merge-proposals/{merge_proposal_id}/comments',
      tags: ['Agents Platform'],
      summary: 'Comment On A Merge Proposal',
      description:
        'Leave a comment on a merge_proposal without recording a review verdict. Unlike reviews, comments accumulate and can still be added once the merge_proposal is merged or closed.',
      successDescription: 'Successful Response',
    })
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
    .output(AgentMergeProposalResponseSchema),
  postV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMerge: oc
    .route({
      method: 'POST',
      path: '/v1/convai/agents/{agent_id}/merge-proposals/{merge_proposal_id}/merge',
      tags: ['Agents Platform'],
      summary: 'Merge A Merge Proposal',
      description:
        'Execute the merge. The caller must have write access to the target branch (admins only, for a protected branch), so this is where a reviewer approves and merges a request opened by someone who could not.',
      successDescription: 'Successful Response',
    })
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
        archive_source_branch: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description('Whether to archive the source branch after merging.'),
          ),
        ),
        force: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description("Keep the source branch's value for every conflict."),
          ),
        ),
      }),
    )
    .output(AgentMergeProposalResponseSchema),
  getV1ConvaiOutboundCampaignsConfig: oc
    .route({
      method: 'GET',
      path: '/v1/convai/outbound-campaigns/config',
      tags: ['Agents Platform'],
      summary: 'Get Outbound Campaign Configuration',
      description:
        "Get the workspace's outbound campaign configuration: the default policy new campaigns take, and per-agent overrides.",
      successDescription: 'Successful Response',
    })
    .output(WorkspaceConfigResponseSchema),
  putV1ConvaiOutboundCampaignsConfig: oc
    .route({
      method: 'PUT',
      path: '/v1/convai/outbound-campaigns/config',
      tags: ['Agents Platform'],
      summary: 'Replace Outbound Campaign Configuration',
      description:
        "Create or replace the workspace's outbound campaign configuration. Send the `version` you last read as `expected_version`, or omit it to create the first configuration. A configuration changed since you read it is not replaced. Campaigns keep the policy they started with.",
      successDescription: 'Successful Response',
    })
    .input(ReplaceWorkspaceConfigRequestSchema)
    .output(WorkspaceConfigResponseSchema),
  getV1ConvaiOutboundCampaignsCampaigns: oc
    .route({
      method: 'GET',
      path: '/v1/convai/outbound-campaigns/campaigns',
      tags: ['Agents Platform'],
      summary: 'List Outbound Campaigns',
      description: "List the workspace's outbound campaigns, newest first.",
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
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '100',
            ),
            v.description('How many items to return at most.'),
            v.metadata({ default: 100 }),
          ),
        ),
        status: v.optional(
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
                    v.array(CampaignStatusSchema),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Only campaigns in one of these statuses.'),
          ),
        ),
        agent_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Only campaigns run by this agent.'),
          ),
        ),
        channel: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  OutboundChannelSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Only campaigns on this channel.'),
          ),
        ),
        mode: v.optional(
          v.pipe(
            v.union([
              v.picklist(['voice', 'message']),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Only voice or only message campaigns.'),
          ),
        ),
        search: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(256)),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'Only campaigns whose name contains this text, or whose ID is exactly this text.',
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(CampaignPageResponseSchema),
  postV1ConvaiOutboundCampaignsCampaignsPauseAll: oc
    .route({
      method: 'POST',
      path: '/v1/convai/outbound-campaigns/campaigns/pause-all',
      tags: ['Agents Platform'],
      summary: 'Pause All Outbound Campaigns',
      description:
        'Pause every running outbound campaign in the workspace. Paused campaigns place no new calls until resumed.',
      successDescription: 'Successful Response',
    })
    .output(PauseAllCampaignsResponseSchema),
  postV1ConvaiOutboundCampaignsCampaignsStopAll: oc
    .route({
      method: 'POST',
      path: '/v1/convai/outbound-campaigns/campaigns/stop-all',
      tags: ['Agents Platform'],
      summary: 'Stop All Outbound Campaigns',
      description:
        "Stop every outbound campaign in the workspace that hasn't finished. Returns `202` while calls already placed are still finishing.",
      successDescription: 'Successful Response',
    })
    .output(StopAllCampaignsResponseSchema),
  postV1ConvaiOutboundCampaignsCampaignsSubmit: oc
    .route({
      method: 'POST',
      path: '/v1/convai/outbound-campaigns/campaigns/submit',
      tags: ['Agents Platform'],
      summary: 'Create An Outbound Campaign',
      description:
        "Create an outbound campaign that calls or messages each recipient with the agent, within the policy's calling windows, retrying and following up as it allows. Returns `201` for a new campaign. A repeated request, matched by `idempotency_key` or else by its body, returns the existing campaign with `created` false.",
      successDescription: 'Successful Response',
    })
    .input(SubmitCampaignRequestSchema)
    .output(SubmitCampaignResponseSchema),
  getV1ConvaiOutboundCampaignsCampaignsCampaignIdLeads: oc
    .route({
      method: 'GET',
      path: '/v1/convai/outbound-campaigns/campaigns/{campaign_id}/leads',
      tags: ['Agents Platform'],
      summary: 'List Outbound Campaign Leads',
      description: 'List the leads of an outbound campaign, one per recipient.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        campaign_id: v.string(),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '100',
            ),
            v.description('How many items to return at most.'),
            v.metadata({ default: 100 }),
          ),
        ),
        search: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(100)),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Only leads whose ID, user ID or phone number contains this text.'),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.union([
              v.picklist(['in_progress', 'finished']),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              "`in_progress` for leads still being called, `finished` for leads that won't be called again.",
            ),
          ),
        ),
        disposition: v.optional(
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
                    v.array(TerminalDispositionSchema),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Only leads that finished in one of these ways.'),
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(CampaignLeadsResponseSchema),
  postV1ConvaiOutboundCampaignsCampaignsCampaignIdLeads: oc
    .route({
      method: 'POST',
      path: '/v1/convai/outbound-campaigns/campaigns/{campaign_id}/leads',
      tags: ['Agents Platform'],
      summary: 'Add Leads To An Outbound Campaign',
      description:
        "Add recipients to an outbound campaign that isn't a draft, stopping, stopped or failed. Recipients whose `id` the campaign already has are skipped, and a `completed` campaign becomes `active` again.",
      successDescription: 'Successful Response',
    })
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
    .output(AddLeadsResponseSchema),
  getV1ConvaiOutboundCampaignsCampaignsCampaignId: oc
    .route({
      method: 'GET',
      path: '/v1/convai/outbound-campaigns/campaigns/{campaign_id}',
      tags: ['Agents Platform'],
      summary: 'Get An Outbound Campaign',
      description: 'Get an outbound campaign and its lead counts.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ campaign_id: v.string() }))
    .output(CampaignResponseSchema),
  getV1ConvaiOutboundCampaignsCampaignsCampaignIdProgress: oc
    .route({
      method: 'GET',
      path: '/v1/convai/outbound-campaigns/campaigns/{campaign_id}/progress',
      tags: ['Agents Platform'],
      summary: 'Get Outbound Campaign Progress',
      description:
        "Get where an outbound campaign's leads and calls stand, and when its next call is due.",
      successDescription: 'Successful Response',
    })
    .input(v.object({ campaign_id: v.string() }))
    .output(CampaignProgressResponseSchema),
  getV1ConvaiOutboundCampaignsCampaignsCampaignIdCalls: oc
    .route({
      method: 'GET',
      path: '/v1/convai/outbound-campaigns/campaigns/{campaign_id}/calls',
      tags: ['Agents Platform'],
      summary: 'List Outbound Campaign Calls',
      description:
        'List the calls of an outbound campaign, newest first: first contacts, retries, callbacks and redirects, whether queued, under way or done.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        campaign_id: v.string(),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '100',
            ),
            v.description('How many items to return at most.'),
            v.metadata({ default: 100 }),
          ),
        ),
        lead_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description("Only this lead's calls."),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  CallStatusSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Only calls in this status.'),
          ),
        ),
        call_result: v.optional(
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
                    v.array(CallResultSchema),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Only calls that ended in one of these results.'),
          ),
        ),
        stage: v.optional(
          v.pipe(
            v.union([
              v.picklist(['queued', 'sent', 'delivered', 'read', 'replied', 'failed']),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Only messages at this delivery stage. Message campaigns only.'),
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(CampaignCallsResponseSchema),
  getV1ConvaiOutboundCampaignsCampaignsCampaignIdFollowUpRequests: oc
    .route({
      method: 'GET',
      path: '/v1/convai/outbound-campaigns/campaigns/{campaign_id}/follow-up-requests',
      tags: ['Agents Platform'],
      summary: 'Get Outbound Campaign Follow-Up Requests',
      description:
        "Count the callbacks and redirects contacts asked for during an outbound campaign's calls.",
      successDescription: 'Successful Response',
    })
    .input(v.object({ campaign_id: v.string() }))
    .output(CampaignFollowUpRequestsResponseSchema),
  getV1ConvaiOutboundCampaignsCampaignsCampaignIdExport: oc
    .route({
      method: 'GET',
      path: '/v1/convai/outbound-campaigns/campaigns/{campaign_id}/export',
      tags: ['Agents Platform'],
      summary: 'Export Outbound Campaign Calls',
      description:
        'Download every call of a campaign, with its lead and conversation results, as CSV.',
      successDescription: 'Campaign calls CSV.',
    })
    .input(
      v.object({
        campaign_id: v.string(),
        limit: v.optional(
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
            v.description(
              'Only export the first N calls; used to preview the columns. Omit to export every call.',
            ),
          ),
        ),
      }),
    ),
  getV1ConvaiOutboundCampaignsCampaignsCampaignIdLeadsLeadId: oc
    .route({
      method: 'GET',
      path: '/v1/convai/outbound-campaigns/campaigns/{campaign_id}/leads/{lead_id}',
      tags: ['Agents Platform'],
      summary: 'Get An Outbound Campaign Lead',
      description: 'Get one lead of an outbound campaign.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ campaign_id: v.string(), lead_id: v.string() }))
    .output(LeadDetailResponseSchema),
  deleteV1ConvaiOutboundCampaignsCampaignsCampaignIdLeadsLeadId: oc
    .route({
      method: 'DELETE',
      path: '/v1/convai/outbound-campaigns/campaigns/{campaign_id}/leads/{lead_id}',
      tags: ['Agents Platform'],
      summary: 'Remove An Outbound Campaign Lead',
      description:
        'Remove a lead from an outbound campaign so it is never called again. Returns `202` when a call already placed may still go through.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ campaign_id: v.string(), lead_id: v.string() }))
    .output(SuppressLeadResponseSchema),
  postV1ConvaiOutboundCampaignsCampaignsCampaignIdPause: oc
    .route({
      method: 'POST',
      path: '/v1/convai/outbound-campaigns/campaigns/{campaign_id}/pause',
      tags: ['Agents Platform'],
      summary: 'Pause An Outbound Campaign',
      description:
        'Pause an outbound campaign. It places no new calls until resumed; calls already placed carry on.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ campaign_id: v.string() }))
    .output(CampaignResponseSchema),
  postV1ConvaiOutboundCampaignsCampaignsCampaignIdResume: oc
    .route({
      method: 'POST',
      path: '/v1/convai/outbound-campaigns/campaigns/{campaign_id}/resume',
      tags: ['Agents Platform'],
      summary: 'Resume An Outbound Campaign',
      description:
        'Resume a paused outbound campaign, including calls an attention item held back.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ campaign_id: v.string() }))
    .output(CampaignResponseSchema),
  postV1ConvaiOutboundCampaignsCampaignsCampaignIdStop: oc
    .route({
      method: 'POST',
      path: '/v1/convai/outbound-campaigns/campaigns/{campaign_id}/stop',
      tags: ['Agents Platform'],
      summary: 'Stop An Outbound Campaign',
      description:
        'Stop an outbound campaign for good: queued calls are cancelled and no lead is called again. Returns `202` with the campaign `stopping` while calls already placed are still finishing.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ campaign_id: v.string() }))
    .output(CampaignResponseSchema),
  getV1ConvaiOutboundCampaignsAttention: oc
    .route({
      method: 'GET',
      path: '/v1/convai/outbound-campaigns/attention',
      tags: ['Agents Platform'],
      summary: 'List Outbound Campaign Attention Items',
      description:
        "List problems in the workspace's outbound campaigns that need you to act, such as an agent or phone number that can no longer be used, newest first. A campaign with an open item holds back the calls it affects.",
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        campaign_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description("Only this campaign's items."),
          ),
        ),
        include_resolved: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Include items that are already resolved.'),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '100',
            ),
            v.description('How many items to return at most.'),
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(AttentionPageResponseSchema),
  postV1ConvaiOutboundCampaignsAttentionAttentionIdRetry: oc
    .route({
      method: 'POST',
      path: '/v1/convai/outbound-campaigns/attention/{attention_id}/retry',
      tags: ['Agents Platform'],
      summary: 'Retry An Outbound Campaign Attention Item',
      description:
        'Place the calls a retryable attention item holds back, once its cause is fixed. Resumes the campaign.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ attention_id: v.string() }))
    .output(AttentionViewSchema),
  postV1ConvaiOutboundCampaignsAttentionAttentionIdResolve: oc
    .route({
      method: 'POST',
      path: '/v1/convai/outbound-campaigns/attention/{attention_id}/resolve',
      tags: ['Agents Platform'],
      summary: 'Resolve An Outbound Campaign Attention Item',
      description: "Close an attention item that can't be retried, recording how it was handled.",
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        attention_id: v.string(),
        resolution: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
          v.description('How the item was handled.'),
        ),
      }),
    )
    .output(AttentionViewSchema),
  getV1SpeechEngine: oc
    .route({
      method: 'GET',
      path: '/v1/speech-engine',
      tags: ['Speech Engine'],
      summary: 'List Speech Engines',
      description: 'Returns a paginated list of Speech Engine resources.',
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
                v.metadata({ type: 'integer', maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(100),
              ),
              '30',
            ),
            v.description(
              'How many Speech Engines to return at maximum. Can not exceed 100, defaults to 30.',
            ),
            v.metadata({ default: 30 }),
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
            v.description('Search term to filter Speech Engines by name'),
          ),
        ),
        sort_direction: v.optional(
          v.pipe(
            v.optional(SortDirectionSchema, 'desc'),
            v.description('The direction to sort the results'),
          ),
        ),
        sort_by: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  AgentSortBySchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('The field to sort the results by'),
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(ListSpeechEnginesResponseSchema),
  postV1SpeechEngine: oc
    .route({
      method: 'POST',
      path: '/v1/speech-engine',
      tags: ['Speech Engine'],
      summary: 'Create Speech Engine',
      description: 'Create a new Speech Engine resource',
      successStatus: 201,
      successDescription: 'Successful Response',
    })
    .input(CreateSpeechEngineRequestSchema)
    .output(SpeechEngineResponseSchema),
  getV1SpeechEngineSpeechEngineId: oc
    .route({
      method: 'GET',
      path: '/v1/speech-engine/{speech_engine_id}',
      tags: ['Speech Engine'],
      summary: 'Get Speech Engine',
      description: 'Retrieve a Speech Engine resource',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        speech_engine_id: v.pipe(
          v.string(),
          v.description('The speech engine ID (accepts seng_ or agent_ prefix)'),
          v.metadata({ examples: ['seng_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
      }),
    )
    .output(SpeechEngineResponseSchema),
  deleteV1SpeechEngineSpeechEngineId: oc
    .route({
      method: 'DELETE',
      path: '/v1/speech-engine/{speech_engine_id}',
      tags: ['Speech Engine'],
      summary: 'Delete Speech Engine',
      description: 'Delete a Speech Engine resource',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        speech_engine_id: v.pipe(
          v.string(),
          v.description('The speech engine ID (accepts seng_ or agent_ prefix)'),
          v.metadata({ examples: ['seng_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
      }),
    ),
  patchV1SpeechEngineSpeechEngineId: oc
    .route({
      method: 'PATCH',
      path: '/v1/speech-engine/{speech_engine_id}',
      tags: ['Speech Engine'],
      summary: 'Update Speech Engine',
      description: 'Update a Speech Engine resource (partial update)',
      successDescription: 'Successful Response',
    })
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
    .output(SpeechEngineResponseSchema),
  postV1SpeechEngineSpeechEngineIdDuplicate: oc
    .route({
      method: 'POST',
      path: '/v1/speech-engine/{speech_engine_id}/duplicate',
      tags: ['Speech Engine'],
      summary: 'Duplicate Speech Engine',
      description: 'Create a new Speech Engine resource by duplicating an existing one',
      successStatus: 201,
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        speech_engine_id: v.pipe(
          v.string(),
          v.description('The speech engine ID (accepts seng_ or agent_ prefix)'),
          v.metadata({ examples: ['seng_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
      }),
    )
    .output(SpeechEngineResponseSchema),
  postV1ConvaiConversationsConversationIdMessages: oc
    .route({
      method: 'POST',
      path: '/v1/convai/conversations/{conversation_id}/messages',
      tags: ['Agents Platform'],
      summary: 'Send Conversation Message',
      description:
        "Send input to a conversation, and wait until the agent finishes or waits on client tool results. With `background` set to true, the endpoint returns 202 when the server admits the turn. Then stream the turn's events with `Last-Event-ID` set to the `stream_cursor`. This endpoint is in alpha and may change.",
      successDescription: 'Successful Response',
    })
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
        background: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If true, return a 202 handle after the turn is admitted instead of waiting for generation to finish.',
            ),
          ),
        ),
      }),
    )
    .output(ConversationTurnSchema),
  postV1ConvaiConversationsConversationIdMessagesStream: oc
    .route({
      method: 'POST',
      path: '/v1/convai/conversations/{conversation_id}/messages/stream',
      tags: ['Agents Platform'],
      summary: 'Send Conversation Message Stream',
      description:
        'Send input to a conversation, and stream the events of the request as server-sent events. The last event is `stream_ended`, which has the outcome of the turn. This endpoint is in alpha and may change.',
      successDescription:
        'Server-sent events. Each event has the stream cursor as its `id`, the event type as its `event`, and a stream envelope as its `data`.',
    })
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
    .output(StreamEnvelopeSchema),
  getV1ConvaiConversationsConversationIdTurnsTurnId: oc
    .route({
      method: 'GET',
      path: '/v1/convai/conversations/{conversation_id}/turns/{turn_id}',
      tags: ['Agents Platform'],
      summary: 'Get Conversation Turn',
      description:
        'Get the status and output of a turn. The status comes from the stored transcript, so a turn that failed after the agent started can show as completed. Only the `stream_ended` event has the real outcome. This endpoint is in alpha and may change.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        conversation_id: v.pipe(v.string(), v.description('The Conversation ID')),
        turn_id: v.pipe(
          v.pipe(v.string(), v.regex(/^[1-9][0-9]*$/), v.maxCodePoints(20)),
          v.description('The Turn ID'),
        ),
      }),
    )
    .output(ConversationTurnSchema),
  postV1ConvaiConversationsConversationIdStop: oc
    .route({
      method: 'POST',
      path: '/v1/convai/conversations/{conversation_id}/stop',
      tags: ['Agents Platform'],
      summary: 'Stop Conversation Turn',
      description:
        'Stop the latest turn of a conversation, and wait until it ends. The turn then has the `interrupted` status, or its own status if it ended before the stop. If the turn does not end in time, the endpoint returns 202 and `in_progress`. This endpoint is in alpha and may change.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ conversation_id: v.pipe(v.string(), v.description('The Conversation ID')) }))
    .output(ConversationTurnSchema),
  getV1ConvaiConversationsConversationIdTurnsTurnIdEvents: oc
    .route({
      method: 'GET',
      path: '/v1/convai/conversations/{conversation_id}/turns/{turn_id}/events',
      tags: ['Agents Platform'],
      summary: 'Stream Conversation Turn Events',
      description:
        'Stream the events of a turn as server-sent events. Send `Last-Event-ID` to resume after an event. The server keeps events for about an hour. This endpoint is in alpha and may change.',
      successDescription:
        'Server-sent events. Each event has the stream cursor as its `id`, the event type as its `event`, and a stream envelope as its `data`.',
    })
    .input(
      v.object({
        conversation_id: v.pipe(v.string(), v.description('The Conversation ID')),
        turn_id: v.pipe(
          v.pipe(v.string(), v.regex(/^[1-9][0-9]*$/), v.maxCodePoints(20)),
          v.description('The Turn ID'),
        ),
      }),
    )
    .output(StreamEnvelopeSchema),
  getV1ConvaiAgentsAgentIdBranchesBranchIdProcedures: oc
    .route({
      method: 'GET',
      path: '/v1/convai/agents/{agent_id}/branches/{branch_id}/procedures',
      tags: ['Agents Platform'],
      summary: 'List Procedures',
      description:
        "List the procedures attached to this agent branch. By default, unpublished drafts take precedence over the latest committed version. Pass agent_version_id to list a published snapshot instead. has_draft is true when a procedure has unpublished draft changes on this branch. Procedure content is not included; use Get Procedure to read a procedure's body.",
      successDescription: 'Successful Response',
    })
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
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('The agent version ID to retrieve the procedure for.'),
            v.metadata({ examples: ['agtvrsn_8901k4t9z5defmb8vh3e9361y7nj'] }),
          ),
        ),
      }),
    )
    .output(ListProceduresResponseModelSchema),
  postV1ConvaiAgentsAgentIdBranchesBranchIdProcedures: oc
    .route({
      method: 'POST',
      path: '/v1/convai/agents/{agent_id}/branches/{branch_id}/procedures',
      tags: ['Agents Platform'],
      summary: 'Create Procedure',
      description: 'Create a new procedure for the agent on a branch.',
      successDescription: 'Successful Response',
    })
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
    .output(CreateProcedureResponseModelSchema),
  postV1ConvaiAgentsAgentIdBranchesBranchIdProceduresCompile: oc
    .route({
      method: 'POST',
      path: '/v1/convai/agents/{agent_id}/branches/{branch_id}/procedures/compile',
      tags: ['Agents Platform'],
      summary: 'Legacy: Compile Procedures',
      description:
        'Legacy. Do not use. Saving an agent draft (`POST /v1/convai/agents/{agent_id}/drafts`) and publishing an agent (`PATCH /v1/convai/agents/{agent_id}`) compile structured procedures into workflow nodes and edges, save the compiled workflow with the draft or version, and return validation errors, so a separate compile call is no longer needed. This endpoint remains available for the time being so existing callers do not break, as a dry-run that compiles the current procedure drafts into a workflow without persisting anything. It will eventually be deprecated.',
      successDescription: 'Successful Response',
    })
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
    .output(CompileProceduresResponseModelSchema),
  getV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureId: oc
    .route({
      method: 'GET',
      path: '/v1/convai/agents/{agent_id}/branches/{branch_id}/procedures/{procedure_id}',
      tags: ['Agents Platform'],
      summary: 'Get Procedure',
      description: 'Retrieve a procedure at a specific version or the current branch HEAD.',
      successDescription: 'Successful Response',
    })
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
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'The version ID to retrieve. If omitted, returns the version at branch HEAD.',
            ),
            v.metadata({ examples: ['agtprcv_7rbqxer9o12cyxi55ckw6sgz1dl4'] }),
          ),
        ),
        agent_version_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('The agent version ID to retrieve the procedure for.'),
            v.metadata({ examples: ['agtvrsn_8901k4t9z5defmb8vh3e9361y7nj'] }),
          ),
        ),
      }),
    )
    .output(ProcedureAtVersionResponseModelSchema),
  deleteV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureId: oc
    .route({
      method: 'DELETE',
      path: '/v1/convai/agents/{agent_id}/branches/{branch_id}/procedures/{procedure_id}',
      tags: ['Agents Platform'],
      summary: 'Remove Procedure',
      description:
        "Remove a procedure from the agent's draft working set. Removing a folder cascades to its entire subtree, rejected if any procedure outside the subtree hands off into it.",
      successDescription: 'Successful Response',
    })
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
    .output(v.any()),
  getV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureIdDraft: oc
    .route({
      method: 'GET',
      path: '/v1/convai/agents/{agent_id}/branches/{branch_id}/procedures/{procedure_id}/draft',
      tags: ['Agents Platform'],
      summary: 'Get Procedure Draft',
      description: "Get user's draft for a procedure",
      successDescription: 'Successful Response',
    })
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
    .output(ProcedureDraftResponseModelSchema),
  deleteV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureIdDraft: oc
    .route({
      method: 'DELETE',
      path: '/v1/convai/agents/{agent_id}/branches/{branch_id}/procedures/{procedure_id}/draft',
      tags: ['Agents Platform'],
      summary: 'Delete Procedure Draft',
      description: "Delete user's draft for a procedure, resetting to the committed version",
      successDescription: 'Successful Response',
    })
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
    .output(v.any()),
  patchV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureIdDraft: oc
    .route({
      method: 'PATCH',
      path: '/v1/convai/agents/{agent_id}/branches/{branch_id}/procedures/{procedure_id}/draft',
      tags: ['Agents Platform'],
      summary: 'Update Procedure Draft',
      description: "Create or update user's draft for a procedure",
      successDescription: 'Successful Response',
    })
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
        type: ProcedureTypeSchema,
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
    .output(ProcedureDraftResponseModelSchema),
  patchV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureIdVisibility: oc
    .route({
      method: 'PATCH',
      path: '/v1/convai/agents/{agent_id}/branches/{branch_id}/procedures/{procedure_id}/visibility',
      tags: ['Agents Platform'],
      summary: 'Update Procedure Visibility',
      description:
        'Update or clear the visibility of a procedure draft. This is the condition that controls if a procedure is visible to the agent in its procedure menu.',
      successDescription: 'Successful Response',
    })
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
    .output(ProcedureDraftResponseModelSchema),
  postV1ConvaiConversationsConversationIdAnalysisRun: oc
    .route({
      method: 'POST',
      path: '/v1/convai/conversations/{conversation_id}/analysis/run',
      tags: ['Agents Workspace Analytics'],
      summary: 'Run Conversation Analysis',
      description:
        "Run the analysis for a conversation using the agent's current evaluation criteria and data collection settings.",
      successDescription: 'Successful Response',
    })
    .input(
      v.object({ conversation_id: v.pipe(v.string(), v.description('ID of the conversation')) }),
    )
    .output(GetConversationResponseModelSchema),
  postV1ConvaiConversationsConversationIdAnalysisEvaluationsRun: oc
    .route({
      method: 'POST',
      path: '/v1/convai/conversations/{conversation_id}/analysis/evaluations/run',
      tags: ['Agents Workspace Analytics'],
      summary: 'Run Conversation Evaluation',
      description: 'Rerun a specific evaluation for a conversation.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        conversation_id: v.pipe(v.string(), v.description('ID of the conversation')),
        evaluation_id: v.pipe(
          v.string(),
          v.description('ID of the single evaluation criterion to rerun.'),
        ),
        scope: v.optional(AnalysisScopeSchema),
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
    .output(GetConversationResponseModelSchema),
  postV1ConvaiAgentsAgentIdUserMemoryErase: oc
    .route({
      method: 'POST',
      path: '/v1/convai/agents/{agent_id}/user-memory/erase',
      tags: ['Agents Platform'],
      summary: 'Erase User Memory',
      description:
        "Erase what this agent remembers about an end user: it stops drawing on their earlier conversations, and what it learned from them is deleted. With `opt_out`, it also stops remembering them in future ones. Other agents' memories of the user are kept. The conversations themselves are not deleted; use the Delete Conversation endpoint for that.",
      successDescription: 'Successful Response',
    })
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
    .output(EraseUserMemoryResponseModelSchema),
  deleteV1ConvaiAgentsAgentIdUserMemoryFactsFactId: oc
    .route({
      method: 'DELETE',
      path: '/v1/convai/agents/{agent_id}/user-memory/facts/{fact_id}',
      tags: ['Agents Platform'],
      summary: 'Delete User Memory Fact',
      description:
        "Delete one thing this agent remembers about an end user, e.g. because it is wrong. Earlier and later values of the same fact are kept and listed separately in Export User Memory. The agent still reads the user's recent conversations verbatim, so it can come across it there until those conversations are erased with Erase User Memory or deleted with Delete Conversation.",
      successStatus: 204,
      successDescription: 'Successful Response',
    })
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
    ),
  deleteV1ConvaiAgentsAgentIdUserMemoryEntitiesEntityId: oc
    .route({
      method: 'DELETE',
      path: '/v1/convai/agents/{agent_id}/user-memory/entities/{entity_id}',
      tags: ['Agents Platform'],
      summary: 'Delete User Memory Entity',
      description:
        "Delete a person, place or thing this agent remembers from an end user's conversations, together with everything it remembers about it. The agent may learn about it again from later conversations. It still reads the user's recent conversations verbatim, so it can come across it there until those conversations are erased with Erase User Memory or deleted with Delete Conversation.",
      successStatus: 204,
      successDescription: 'Successful Response',
    })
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
    ),
  postV1ConvaiAgentsAgentIdUserMemoryExport: oc
    .route({
      method: 'POST',
      path: '/v1/convai/agents/{agent_id}/user-memory/export',
      tags: ['Agents Platform'],
      summary: 'Export User Memory',
      description:
        'Get a copy of everything this agent remembers about an end user, to answer their request to access or take their data; each agent remembers its users separately. Conversations are not included; use the Get Conversation Details endpoint for those. Someone who reached you under identities that were never linked is a separate user for each.',
      successDescription: 'Successful Response',
    })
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
    .output(ExportUserMemoryResponseModelSchema),
  postV1ConvaiUsersFindByIdentity: oc
    .route({
      method: 'POST',
      path: '/v1/convai/users/find-by-identity',
      tags: ['Agents Platform'],
      summary: 'Find Agents User By Identity',
      description:
        "The end user an active identity belongs to in the caller's workspace, e.g. the `user_id` your conversation initiation data sent for them. Use the returned `user_id` with Erase User Memory or Export User Memory. Never creates a user or identity.",
      successDescription: 'Successful Response',
    })
    .input(FindAgentsUserByIdentityRequestModelSchema)
    .output(FindAgentsUserByIdentityResponseModelSchema),
  getV1ConvaiEnvironmentVariables: oc
    .route({
      method: 'GET',
      path: '/v1/convai/environment-variables',
      tags: ['Agents Platform'],
      summary: 'List Environment Variables',
      description: 'List all environment variables for the workspace with optional filtering',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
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
            v.description('Pagination cursor from previous response'),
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
              '100',
            ),
            v.description('Number of items to return (1-100)'),
            v.metadata({ default: 100 }),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter by exact label match'),
          ),
        ),
        environment: v.optional(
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
              'Filter to only return variables that have this environment. When specified, the values dict in the response will only contain this environment.',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.union([
              v.picklist(['string', 'secret', 'auth_connection']),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter by variable type'),
          ),
        ),
      }),
    )
    .output(EnvironmentVariablesListResponseSchema),
  postV1ConvaiEnvironmentVariables: oc
    .route({
      method: 'POST',
      path: '/v1/convai/environment-variables',
      tags: ['Agents Platform'],
      summary: 'Create Environment Variable',
      description: 'Create a new environment variable for the workspace',
      successDescription: 'Successful Response',
    })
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
    .output(EnvironmentVariableResponseSchema),
  getV1ConvaiEnvironmentVariablesEnvVarId: oc
    .route({
      method: 'GET',
      path: '/v1/convai/environment-variables/{env_var_id}',
      tags: ['Agents Platform'],
      summary: 'Get Environment Variable',
      description: 'Get a specific environment variable by ID',
      successDescription: 'Successful Response',
    })
    .input(v.object({ env_var_id: v.string() }))
    .output(EnvironmentVariableResponseSchema),
  deleteV1ConvaiEnvironmentVariablesEnvVarId: oc
    .route({
      method: 'DELETE',
      path: '/v1/convai/environment-variables/{env_var_id}',
      tags: ['Agents Platform'],
      summary: 'Delete Environment Variable',
      description:
        'Delete an environment variable and its values in all environments. The delete is rejected while the latest version of an unarchived agent branch, a tool, an MCP server or the workspace conversation initiation webhook uses the variable. Archived branches and earlier versions are not checked.',
      successStatus: 204,
      successDescription: 'Environment variable deleted',
    })
    .input(v.object({ env_var_id: v.string() })),
  patchV1ConvaiEnvironmentVariablesEnvVarId: oc
    .route({
      method: 'PATCH',
      path: '/v1/convai/environment-variables/{env_var_id}',
      tags: ['Agents Platform'],
      summary: 'Update Environment Variable',
      description:
        "Replace an environment variable's values. Use null to remove its value for an environment (except production); delete an environment with DELETE /v1/convai/environments/{environment}.",
      successDescription: 'Successful Response',
    })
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
    .output(EnvironmentVariableResponseSchema),
  getV1ConvaiEnvironments: oc
    .route({
      method: 'GET',
      path: '/v1/convai/environments',
      tags: ['Agents Platform'],
      summary: 'List Environments',
      description: "List the workspace environments, including 'production'.",
      successDescription: 'Successful Response',
    })
    .output(EnvironmentsListResponseSchema),
  postV1ConvaiEnvironments: oc
    .route({
      method: 'POST',
      path: '/v1/convai/environments',
      tags: ['Agents Platform'],
      summary: 'Create Environment',
      description:
        'Create a workspace environment. Variables without a value for it fall back to their production value.',
      successDescription: 'Successful Response',
    })
    .input(CreateEnvironmentRequestSchema)
    .output(EnvironmentResponseSchema),
  deleteV1ConvaiEnvironmentsEnvironment: oc
    .route({
      method: 'DELETE',
      path: '/v1/convai/environments/{environment}',
      tags: ['Agents Platform'],
      summary: 'Delete Environment',
      description:
        "Delete a workspace environment and remove its values from all environment variables. 'production' cannot be deleted.",
      successStatus: 204,
      successDescription: 'Environment deleted',
    })
    .input(
      v.object({
        environment: v.pipe(
          v.string(),
          v.description("Name of the environment to delete, e.g. 'staging'."),
        ),
      }),
    ),
  getV1SupportRequesters: oc
    .route({
      method: 'GET',
      path: '/v1/support/requesters',
      tags: ['Customer Support'],
      summary: 'List Support Requesters',
      description:
        'List active Agents Users for the workspace as support requesters. Requires support read permission.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        ids: v.optional(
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
            v.description('Only return requesters with these IDs.'),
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
              '100',
            ),
            v.description('Number of requesters to return.'),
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(PaginatedResultTicketRequesterResponseSchema),
  postV1SupportRequestersSyncSlack: oc
    .route({
      method: 'POST',
      path: '/v1/support/requesters/sync/slack',
      tags: ['Customer Support'],
      summary: 'Sync Slack Requesters',
      description:
        'Import the members of a connected Slack workspace as support requesters. Requires support write permission.',
      successDescription: 'Successful Response',
    })
    .input(SyncSlackRequestersRequestSchema)
    .output(SyncSlackRequestersResponseSchema),
  getV1SupportTags: oc
    .route({
      method: 'GET',
      path: '/v1/support/tags',
      tags: ['Customer Support'],
      summary: 'List Ticket Tags',
      description:
        'List active ticket tags for the workspace, newest first. Requires support read permission.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        ids: v.optional(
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
            v.description('Only return ticket tags with these IDs.'),
          ),
        ),
        include_archived: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Whether to include archived ticket tags.'),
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
              '100',
            ),
            v.description('Number of ticket tags to return.'),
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(PaginatedResultTicketTagResponseSchema),
  postV1SupportTags: oc
    .route({
      method: 'POST',
      path: '/v1/support/tags',
      tags: ['Customer Support'],
      summary: 'Create Ticket Tag',
      description: 'Create a ticket tag for the workspace. Requires support write permission.',
      successDescription: 'Successful Response',
    })
    .input(CreateTicketTagRequestSchema)
    .output(TicketTagResponseSchema),
  patchV1SupportTagsTagId: oc
    .route({
      method: 'PATCH',
      path: '/v1/support/tags/{tag_id}',
      tags: ['Customer Support'],
      summary: 'Update Ticket Tag',
      description: 'Update a ticket tag. Requires support write permission.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        tag_id: v.string(),
        name: v.optional(
          v.union([v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(120)), v.null()]),
        ),
        archived: v.optional(v.union([v.boolean(), v.null()])),
      }),
    )
    .output(TicketTagResponseSchema),
  getV1SupportSlaPolicies: oc
    .route({
      method: 'GET',
      path: '/v1/support/sla-policies',
      tags: ['Customer Support'],
      summary: 'List Ticket Sla Policies',
      description: 'List ticket SLA policies for the workspace, newest first.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        include_archived: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Whether to include archived SLA policies.'),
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
              '100',
            ),
            v.description('Number of ticket SLA policies to return.'),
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(PaginatedResultTicketSLAPolicyResponseSchema),
  postV1SupportSlaPolicies: oc
    .route({
      method: 'POST',
      path: '/v1/support/sla-policies',
      tags: ['Customer Support'],
      summary: 'Create Ticket Sla Policy',
      description:
        'Create a ticket SLA policy for the workspace. Requires support write permission.',
      successDescription: 'Successful Response',
    })
    .input(CreateTicketSLAPolicyRequestSchema)
    .output(TicketSLAPolicyResponseSchema),
  getV1SupportSlaPoliciesPolicyId: oc
    .route({
      method: 'GET',
      path: '/v1/support/sla-policies/{policy_id}',
      tags: ['Customer Support'],
      summary: 'Get Ticket Sla Policy',
      description: 'Get a ticket SLA policy for the workspace.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ policy_id: v.string() }))
    .output(TicketSLAPolicyResponseSchema),
  patchV1SupportSlaPoliciesPolicyId: oc
    .route({
      method: 'PATCH',
      path: '/v1/support/sla-policies/{policy_id}',
      tags: ['Customer Support'],
      summary: 'Update Ticket Sla Policy',
      description:
        'Update a ticket SLA policy, including archiving or restoring it. Requires support write permission.',
      successDescription: 'Successful Response',
    })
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
    .output(TicketSLAPolicyResponseSchema),
  getV1SupportTickets: oc
    .route({
      method: 'GET',
      path: '/v1/support/tickets',
      tags: ['Customer Support'],
      summary: 'List Tickets',
      description: 'List tickets',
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
              '30',
            ),
            v.metadata({ default: 30 }),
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
        search: v.optional(
          v.union([
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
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
                  v.array(TicketStatusSchema),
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
        priority: v.optional(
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
                  v.array(TicketPrioritySchema),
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
        sla_status: v.optional(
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
                  v.array(TicketSLAStatusSchema),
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
        deadline_status: v.optional(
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
                  v.array(TicketDeadlineStatusSchema),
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
        requester_user_id: v.optional(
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
        assignee_id: v.optional(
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
        tag_ids: v.optional(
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
            v.description('Only return tickets with any of these tag IDs.'),
          ),
        ),
        unassigned: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        sort_by: v.optional(
          v.pipe(
            v.optional(TicketSortBySchema, 'updated_at'),
            v.description('The field to sort the results by'),
          ),
        ),
        sort_direction: v.optional(
          v.pipe(
            v.optional(SortDirectionSchema, 'desc'),
            v.description('The direction to sort the results'),
          ),
        ),
      }),
    )
    .output(PaginatedResultTicketListItemResponseSchema),
  postV1SupportTickets: oc
    .route({
      method: 'POST',
      path: '/v1/support/tickets',
      tags: ['Customer Support'],
      summary: 'Create Ticket',
      description: 'Create ticket',
      successStatus: 201,
      successDescription: 'Successful Response',
    })
    .input(CreateTicketRequestSchema)
    .output(GetTicketResponseSchema),
  postV1SupportTicketsTicketIdMessages: oc
    .route({
      method: 'POST',
      path: '/v1/support/tickets/{ticket_id}/messages',
      tags: ['Customer Support'],
      summary: 'Create Ticket Message',
      description: 'Create ticket message',
      successStatus: 201,
      successDescription: 'Successful Response',
    })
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
    .output(CreateTicketMessageResponseSchema),
  getV1SupportTicketsTicketId: oc
    .route({
      method: 'GET',
      path: '/v1/support/tickets/{ticket_id}',
      tags: ['Customer Support'],
      summary: 'Get Ticket',
      description: 'Get ticket',
      successDescription: 'Successful Response',
    })
    .input(v.object({ ticket_id: v.string() }))
    .output(GetTicketResponseSchema),
  deleteV1SupportTicketsTicketId: oc
    .route({
      method: 'DELETE',
      path: '/v1/support/tickets/{ticket_id}',
      tags: ['Customer Support'],
      summary: 'Delete Ticket',
      description: 'Delete ticket',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(v.object({ ticket_id: v.string() })),
  patchV1SupportTicketsTicketId: oc
    .route({
      method: 'PATCH',
      path: '/v1/support/tickets/{ticket_id}',
      tags: ['Customer Support'],
      summary: 'Update Ticket',
      description: 'Update ticket',
      successDescription: 'Successful Response',
    })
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
    .output(GetTicketResponseSchema),
  getV1ConvaiRealtimeConversationGroups: oc
    .route({
      method: 'GET',
      path: '/v1/convai/realtime/conversation-groups',
      tags: ['Realtime'],
      summary: 'List Realtime Conversation Groups',
      description: 'List the realtime conversation groups the current user can view.',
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
            v.description('How many conversation groups to return. Can not exceed 100.'),
            v.metadata({ default: 100 }),
          ),
        ),
        search: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(64)),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'If specified, only conversation groups whose title or description contains this string (case-insensitive) are returned.',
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
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(RealtimeConversationGroupsResponseModelSchema),
  postV1ConvaiRealtimeConversationGroups: oc
    .route({
      method: 'POST',
      path: '/v1/convai/realtime/conversation-groups',
      tags: ['Realtime'],
      summary: 'Create Realtime Conversation Group',
      description: 'Create a realtime conversation group owned by the current user.',
      successDescription: 'Successful Response',
    })
    .input(CreateRealtimeConversationGroupRequestModelSchema)
    .output(RealtimeConversationGroupResponseModelSchema),
  getV1ConvaiRealtimeConversationGroupsConversationGroupId: oc
    .route({
      method: 'GET',
      path: '/v1/convai/realtime/conversation-groups/{conversation_group_id}',
      tags: ['Realtime'],
      summary: 'Get Realtime Conversation Group',
      description: 'Get a realtime conversation group by id.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        conversation_group_id: v.pipe(
          v.string(),
          v.description('The id of a realtime conversation group.'),
        ),
      }),
    )
    .output(RealtimeConversationGroupResponseModelSchema),
  deleteV1ConvaiRealtimeConversationGroupsConversationGroupId: oc
    .route({
      method: 'DELETE',
      path: '/v1/convai/realtime/conversation-groups/{conversation_group_id}',
      tags: ['Realtime'],
      summary: 'Delete Realtime Conversation Group',
      description:
        'Delete a realtime conversation group. Every conversation in it becomes ungrouped, so access granted through the group is revoked.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        conversation_group_id: v.pipe(
          v.string(),
          v.description('The id of a realtime conversation group.'),
        ),
      }),
    )
    .output(v.any()),
  patchV1ConvaiRealtimeConversationGroupsConversationGroupId: oc
    .route({
      method: 'PATCH',
      path: '/v1/convai/realtime/conversation-groups/{conversation_group_id}',
      tags: ['Realtime'],
      summary: 'Update Realtime Conversation Group',
      description: 'Rename or re-describe a realtime conversation group.',
      successDescription: 'Successful Response',
    })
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
    .output(RealtimeConversationGroupResponseModelSchema),
  putV1ConvaiRealtimeConversationsConversationIdConversationGroup: oc
    .route({
      method: 'PUT',
      path: '/v1/convai/realtime/conversations/{conversation_id}/conversation-group',
      tags: ['Realtime'],
      summary: 'Set Realtime Conversation Group',
      description:
        'Place a realtime conversation in a conversation group, moving it out of its current group if it has one.',
      successDescription: 'Successful Response',
    })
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
    .output(v.any()),
  deleteV1ConvaiRealtimeConversationsConversationIdConversationGroup: oc
    .route({
      method: 'DELETE',
      path: '/v1/convai/realtime/conversations/{conversation_id}/conversation-group',
      tags: ['Realtime'],
      summary: 'Clear Realtime Conversation Group',
      description: 'Remove a realtime conversation from its conversation group.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        conversation_id: v.pipe(v.string(), v.description('The id of a realtime conversation.')),
      }),
    )
    .output(v.any()),
  postV1ConvaiRealtimeClientSecrets: oc
    .route({
      method: 'POST',
      path: '/v1/convai/realtime/client_secrets',
      tags: ['Realtime'],
      summary: 'Create Realtime Client Secret',
      description:
        'Create an ephemeral client secret for authenticating browser-based Realtime API sessions.',
      successDescription: 'Successful Response',
    })
    .input(v.union([CreateClientSecretRequestSchema, v.null()]))
    .output(ClientSecretResponseSchema),
  postV1MusicPlan: oc
    .route({
      method: 'POST',
      path: '/v1/music/plan',
      tags: ['music-generation'],
      summary: 'Generate Composition Plan',
      description: 'Generate a composition plan from a prompt.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        enable_logging: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description(
              'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
            ),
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
        model_id: v.optional(MusicModelIDSchema),
      }),
    )
    .output(v.union([MusicPromptSchema, CompositionPlanSchema])),
  postV1Music: oc
    .route({
      method: 'POST',
      path: '/v1/music',
      tags: ['music-generation'],
      summary: 'Compose Music',
      description: 'Compose a song from a prompt or a composition plan.',
      successDescription: 'The generated audio file in the format specified',
    })
    .input(
      v.object({
        output_format: v.optional(
          v.optional(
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
        ),
        enable_logging: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description(
              'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
            ),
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
        model_id: v.optional(MusicModelIDSchema),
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
        force_instrumental: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If true, guarantees that the generated song will be instrumental. If false, the song may or may not be instrumental depending on the `prompt`. Can only be used with `prompt`.',
            ),
          ),
        ),
        finetune_id: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(100)), v.null()]),
            v.description('The ID of the finetune to use for the generation'),
          ),
        ),
        finetune_strength: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.gtValue(0), v.maxValue(2)), 1),
            v.description(
              'How strongly the finetune influences the generation. Defaults to 1.0 (full strength). Lower values soften the influence of the finetune, leaving more room for prompt-level steering. Only meaningful when `finetune_id` is also provided.',
            ),
          ),
        ),
        use_phonetic_names: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If true, proper names in the prompt will be phonetically spelled in the lyrics for better pronunciation by the music model. The original names will be restored in word timestamps.',
            ),
          ),
        ),
        respect_sections_durations: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              'Controls how strictly section durations in the `composition_plan` are enforced. Only used with `composition_plan` and only applies to `music_v1`; for `music_v2` and `music_v2_5` section durations are always enforced and this is ignored. When false for `music_v1`, the model may adjust individual section durations for better quality and latency, while preserving the total song duration from the plan.',
            ),
          ),
        ),
        store_for_inpainting: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description('Whether to store the generated song for inpainting.'),
          ),
        ),
        sign_with_c2pa: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Whether to sign the generated song with C2PA. Applicable only for mp3 files.',
            ),
          ),
        ),
      }),
    ),
  postV1MusicDetailed: oc
    .route({
      method: 'POST',
      path: '/v1/music/detailed',
      tags: ['music-generation'],
      summary: 'Compose Music With A Detailed Response',
      description: 'Compose a song from a prompt or a composition plan.',
      successDescription: 'Multipart/mixed response with JSON metadata and binary audio file',
    })
    .input(
      v.object({
        output_format: v.optional(
          v.optional(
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
        ),
        enable_logging: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description(
              'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
            ),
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
        model_id: v.optional(MusicModelIDSchema),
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
        force_instrumental: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If true, guarantees that the generated song will be instrumental. If false, the song may or may not be instrumental depending on the `prompt`. Can only be used with `prompt`.',
            ),
          ),
        ),
        finetune_id: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(100)), v.null()]),
            v.description('The ID of the finetune to use for the generation'),
          ),
        ),
        finetune_strength: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.gtValue(0), v.maxValue(2)), 1),
            v.description(
              'How strongly the finetune influences the generation. Defaults to 1.0 (full strength). Lower values soften the influence of the finetune, leaving more room for prompt-level steering. Only meaningful when `finetune_id` is also provided.',
            ),
          ),
        ),
        use_phonetic_names: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If true, proper names in the prompt will be phonetically spelled in the lyrics for better pronunciation by the music model. The original names will be restored in word timestamps.',
            ),
          ),
        ),
        respect_sections_durations: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              'Controls how strictly section durations in the `composition_plan` are enforced. Only used with `composition_plan` and only applies to `music_v1`; for `music_v2` and `music_v2_5` section durations are always enforced and this is ignored. When false for `music_v1`, the model may adjust individual section durations for better quality and latency, while preserving the total song duration from the plan.',
            ),
          ),
        ),
        store_for_inpainting: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description('Whether to store the generated song for inpainting.'),
          ),
        ),
        with_timestamps: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description('Whether to return the timestamps of the words in the generated song.'),
          ),
        ),
        with_waveform_visual: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description('Whether to return the visual waveform of the generated song.'),
          ),
        ),
        sign_with_c2pa: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Whether to sign the generated song with C2PA. Applicable only for mp3 files.',
            ),
          ),
        ),
        model_style_prefix: v.optional(v.optional(v.picklist(['music', 'sfx']), 'music')),
      }),
    ),
  postV1MusicDetailedStream: oc
    .route({
      method: 'POST',
      path: '/v1/music/detailed/stream',
      tags: ['music-generation'],
      summary: 'Stream Composed Music With A Detailed Response',
      description: 'Stream a song and its detailed metadata using Server-Sent Events (SSE).',
      successDescription:
        'Server-Sent Events for composition plan, song metadata, audio chunks with optional word timestamps and visual waveform, and completion.',
    })
    .input(
      v.object({
        output_format: v.optional(
          v.optional(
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
        ),
        enable_logging: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description(
              'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
            ),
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
        model_id: v.optional(MusicModelIDSchema),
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
        force_instrumental: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If true, guarantees that the generated song will be instrumental. If false, the song may or may not be instrumental depending on the `prompt`. Can only be used with `prompt`.',
            ),
          ),
        ),
        finetune_id: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(100)), v.null()]),
            v.description('The ID of the finetune to use for the generation'),
          ),
        ),
        finetune_strength: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.gtValue(0), v.maxValue(2)), 1),
            v.description(
              'How strongly the finetune influences the generation. Defaults to 1.0 (full strength). Lower values soften the influence of the finetune, leaving more room for prompt-level steering. Only meaningful when `finetune_id` is also provided.',
            ),
          ),
        ),
        use_phonetic_names: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If true, proper names in the prompt will be phonetically spelled in the lyrics for better pronunciation by the music model. The original names will be restored in word timestamps.',
            ),
          ),
        ),
        store_for_inpainting: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description('Whether to store the generated song for inpainting.'),
          ),
        ),
        with_timestamps: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description('Whether to return the timestamps of the words in the generated song.'),
          ),
        ),
        with_waveform_visual: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description('Whether to return the visual waveform of the generated song.'),
          ),
        ),
      }),
    ),
  postV1MusicStream: oc
    .route({
      method: 'POST',
      path: '/v1/music/stream',
      tags: ['music-generation'],
      summary: 'Stream Composed Music',
      description: 'Stream a composed song from a prompt or a composition plan.',
      successDescription: 'Streaming audio data in the format specified',
    })
    .input(
      v.object({
        output_format: v.optional(
          v.optional(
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
        ),
        enable_logging: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description(
              'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
            ),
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
        model_id: v.optional(MusicModelIDSchema),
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
        force_instrumental: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If true, guarantees that the generated song will be instrumental. If false, the song may or may not be instrumental depending on the `prompt`. Can only be used with `prompt`.',
            ),
          ),
        ),
        finetune_id: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(100)), v.null()]),
            v.description('The ID of the finetune to use for the generation'),
          ),
        ),
        finetune_strength: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.gtValue(0), v.maxValue(2)), 1),
            v.description(
              'How strongly the finetune influences the generation. Defaults to 1.0 (full strength). Lower values soften the influence of the finetune, leaving more room for prompt-level steering. Only meaningful when `finetune_id` is also provided.',
            ),
          ),
        ),
        use_phonetic_names: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If true, proper names in the prompt will be phonetically spelled in the lyrics for better pronunciation by the music model. The original names will be restored in word timestamps.',
            ),
          ),
        ),
        store_for_inpainting: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description('Whether to store the generated song for inpainting.'),
          ),
        ),
      }),
    ),
  postV1MusicUpload: oc
    .route({
      method: 'POST',
      path: '/v1/music/upload',
      tags: ['music-generation'],
      summary: 'Upload Music',
      description:
        'Upload a music file to be later used for inpainting. Price for uploading is the same as the one for song generation. All uploaded content gets inspected for copyright infringement. If copyrighted content is detected, half of the request cost is still charged.',
      successDescription: 'Successfully uploaded music file with optional composition plan',
    })
    .output(MusicUploadResponseSchema),
  postV1MusicStemSeparation: oc
    .route({
      method: 'POST',
      path: '/v1/music/stem-separation',
      tags: ['music-generation'],
      summary: 'Stem Separation',
      description:
        'Separate an audio file into individual stems. This endpoint might have high latency, depending on the length of the audio file.',
      successDescription:
        'ZIP archive containing separated audio stems. Each stem is provided as a separate audio file in the requested output format.',
    })
    .input(
      v.object({
        output_format: v.optional(
          v.pipe(
            v.optional(AllowedOutputFormatsSchema, 'mp3_44100_128'),
            v.description(
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
            ),
          ),
        ),
        enable_logging: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description(
              'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
            ),
          ),
        ),
      }),
    ),
  getV1MusicFinetunes: oc
    .route({
      method: 'GET',
      path: '/v1/music/finetunes',
      tags: ['music-finetunes'],
      summary: 'Get Music Finetunes',
      description:
        'List music finetunes accessible to you (your own, workspace-shared, and ElevenLabs-curated), with optional filtering, sorting, and cursor pagination.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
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
            v.description('Used for fetching the next page. Cursor is returned in the response.'),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 150 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(150),
              ),
              '50',
            ),
            v.description('How many finetunes to return. Max 150, default 50.'),
            v.metadata({ default: 50 }),
          ),
        ),
        visibility: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  FinetuneVisibilitySchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description(
              "Filter by visibility. 'private' returns private finetunes; 'workspace' returns workspace-shared finetunes; 'public' returns public finetunes, which are currently ElevenLabs curated finetunes. Omit to return all accessible finetunes.",
            ),
          ),
        ),
        created_by: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  FinetuneCreatedBySchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description(
              "Filter by creator. 'self' returns finetunes you created; 'workspace' returns finetunes created by workspace teammates; 'elevenlabs' returns ElevenLabs curated finetunes. Omit to return finetunes from all creators.",
            ),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.optional(v.picklist(['created_at', 'name']), 'created_at'),
            v.description('Sort by field (created_at or name)'),
          ),
        ),
        sort_direction: v.optional(
          v.pipe(
            v.optional(v.picklist(['asc', 'desc']), 'desc'),
            v.description('Sort direction (asc or desc)'),
          ),
        ),
      }),
    )
    .output(MusicFinetunePageResponseModelSchema),
  postV1MusicFinetunes: oc
    .route({
      method: 'POST',
      path: '/v1/music/finetunes',
      tags: ['music-finetunes'],
      summary: 'Create Music Finetune',
      description: 'Create a new music finetune',
      successStatus: 201,
      successDescription: 'Successful Response',
    })
    .output(MusicFinetuneResponseModelSchema),
  getV1MusicFinetunesFinetuneId: oc
    .route({
      method: 'GET',
      path: '/v1/music/finetunes/{finetune_id}',
      tags: ['music-finetunes'],
      summary: 'Get Music Finetune',
      description: 'Get a music finetune.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ finetune_id: v.string() }))
    .output(MusicFinetuneResponseModelSchema),
  deleteV1MusicFinetunesFinetuneId: oc
    .route({
      method: 'DELETE',
      path: '/v1/music/finetunes/{finetune_id}',
      tags: ['music-finetunes'],
      summary: 'Delete Music Finetune',
      description: 'Delete a music finetune',
      successDescription: 'Successful Response',
    })
    .input(v.object({ finetune_id: v.string() }))
    .output(MusicFinetuneResponseModelSchema),
  patchV1MusicFinetunesFinetuneId: oc
    .route({
      method: 'PATCH',
      path: '/v1/music/finetunes/{finetune_id}',
      tags: ['music-finetunes'],
      summary: 'Update Music Finetune',
      description: 'Update a music finetune.',
      successDescription: 'Successful Response',
    })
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
    .output(MusicFinetuneResponseModelSchema),
  getV1ProductionsOrders: oc
    .route({
      method: 'GET',
      path: '/v1/productions/orders',
      tags: ['productions'],
      summary: 'List Orders',
      description:
        'Lists Productions orders in the workspace. Supports filtering by status and date range, with pagination.',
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
                v.metadata({ type: 'integer', maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(100),
              ),
              '20',
            ),
            v.description('Maximum number of orders to return per page.'),
            v.metadata({ default: 20 }),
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
            v.description('Number of orders to skip for pagination.'),
            v.metadata({ default: 0 }),
          ),
        ),
        status: v.optional(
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
                    v.array(OrderStateSchema),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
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
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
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
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter orders created on or before this date.'),
          ),
        ),
      }),
    )
    .output(ListOrdersResponseSchema),
  postV1ProductionsOrders: oc
    .route({
      method: 'POST',
      path: '/v1/productions/orders',
      tags: ['productions'],
      summary: 'Create Order',
      description:
        'Creates a new Productions order in the workspace. The order starts in the open state and can be configured with items before submission.',
      successDescription: 'Successful Response',
    })
    .input(v.union([CreateOrderRequestSchema, v.null()]))
    .output(CreateOrderResponseSchema),
  getV1ProductionsOrdersOrderId: oc
    .route({
      method: 'GET',
      path: '/v1/productions/orders/{order_id}',
      tags: ['productions'],
      summary: 'Get Order',
      description:
        'Retrieves full details for a Productions order.\n\nQuote and pricing information may not be available immediately; if you wish to see the quote before submission, you may need to poll the order details until it is ready.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ order_id: v.pipe(OrderIdSchema, v.description('The ID of the order.')) }))
    .output(OrderResponseSchema),
  patchV1ProductionsOrdersOrderId: oc
    .route({
      method: 'PATCH',
      path: '/v1/productions/orders/{order_id}',
      tags: ['productions'],
      summary: 'Update Order',
      description: 'Updates an open order.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        order_id: v.pipe(OrderIdSchema, v.description('The ID of the order.')),
        request: UpdateOrderRequestSchema,
      }),
    )
    .output(UpdateOrderResponseSchema),
  postV1ProductionsOrdersOrderIdMedia: oc
    .route({
      method: 'POST',
      path: '/v1/productions/orders/{order_id}/media',
      tags: ['productions'],
      summary: 'Register Media',
      description:
        'Registers a media file with an order, either by uploading it directly or by providing a URL to fetch it from. Exactly one of `media` or `media_url` must be provided. The registered media can then be referenced when adding order items.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        order_id: v.pipe(
          OrderIdSchema,
          v.description('The ID of the order to which this media will be attached.'),
        ),
      }),
    )
    .output(RegisterMediaResponseSchema),
  getV1ProductionsOrdersOrderIdMediaMediaId: oc
    .route({
      method: 'GET',
      path: '/v1/productions/orders/{order_id}/media/{media_id}',
      tags: ['productions'],
      summary: 'Get Media Info',
      description:
        'Retrieves metadata and a time-limited download URL for a previously uploaded media file.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        order_id: v.pipe(OrderIdSchema, v.description('The ID of the order.')),
        media_id: v.pipe(MediaIdSchema, v.description('The ID of the media file.')),
      }),
    )
    .output(OrderMediaResponseSchema),
  postV1ProductionsOrdersOrderIdItems: oc
    .route({
      method: 'POST',
      path: '/v1/productions/orders/{order_id}/items',
      tags: ['productions'],
      summary: 'Upsert Order Item',
      description:
        'Adds or updates an order item on an open order. Returns the item ID and the quoted price.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        order_id: v.pipe(OrderIdSchema, v.description('The ID of the order.')),
        request: UpsertOrderItemRequestSchema,
      }),
    )
    .output(UpsertOrderItemResponseSchema),
  deleteV1ProductionsOrdersOrderIdItemsItemId: oc
    .route({
      method: 'DELETE',
      path: '/v1/productions/orders/{order_id}/items/{item_id}',
      tags: ['productions'],
      summary: 'Remove Order Item',
      description: 'Removes an order item from an open order.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        order_id: v.pipe(OrderIdSchema, v.description('The ID of the order.')),
        item_id: v.pipe(ItemIdSchema, v.description('The ID of the order item.')),
      }),
    )
    .output(RemoveOrderItemResponseSchema),
  postV1ProductionsOrdersOrderIdSubmit: oc
    .route({
      method: 'POST',
      path: '/v1/productions/orders/{order_id}/submit',
      tags: ['productions'],
      summary: 'Submit Order',
      description:
        'Submits an open order for processing. The order must have at least one item. Once submitted, items can no longer be modified.\n\nUpon submission, the workspace will be charged for the order. The quote is based on information extracted from the uploaded media, such as its duration. The quote may not be available immediately; if you wish to see the quote before submission, you may need to poll the order details until the quote is ready.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ order_id: v.pipe(OrderIdSchema, v.description('The ID of the order.')) }))
    .output(SubmitOrderResponseSchema),
  getV1ProductionsOrdersOrderIdDeliverables: oc
    .route({
      method: 'GET',
      path: '/v1/productions/orders/{order_id}/deliverables',
      tags: ['productions'],
      summary: 'Get Order Deliverables',
      description:
        'Retrieves the delivered files for a completed order. Returns an empty list if the order is not yet completed.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ order_id: v.pipe(OrderIdSchema, v.description('The ID of the order.')) }))
    .output(OrderDeliverablesResponseSchema),
  getV1ProductionsOrdersLanguagesOrderItemKind: oc
    .route({
      method: 'GET',
      path: '/v1/productions/orders/languages/{order_item_kind}',
      tags: ['productions'],
      summary: 'Get Available Languages',
      description: 'Returns the available languages for a given order item kind.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        order_item_kind: v.pipe(OrderItemKindSchema, v.description('The kind of order item.')),
      }),
    )
    .output(LanguagesResponseSchema),
  postV1VoicesPvc: oc
    .route({
      method: 'POST',
      path: '/v1/voices/pvc',
      tags: ['pvc-voices'],
      summary: 'Create Pvc Voice',
      description: 'Creates a new PVC voice with metadata but no samples',
      successDescription: 'Successful Response',
    })
    .input(BodyCreatePVCVoiceV1VoicesPvcPostSchema)
    .output(AddVoiceResponseModelSchema),
  postV1VoicesPvcVoiceId: oc
    .route({
      method: 'POST',
      path: '/v1/voices/pvc/{voice_id}',
      tags: ['pvc-voices'],
      summary: 'Edit Pvc Voice',
      description: 'Edit PVC voice metadata',
      successDescription: 'Successful Response',
    })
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
    .output(AddVoiceResponseModelSchema),
  postV1VoicesPvcVoiceIdSamples: oc
    .route({
      method: 'POST',
      path: '/v1/voices/pvc/{voice_id}/samples',
      tags: ['pvc-voices'],
      summary: 'Add Samples To Pvc Voice',
      description: 'Add audio samples to a PVC voice',
      successDescription: 'Successful Response',
    })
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
    .output(v.array(SampleResponseModelSchema)),
  postV1VoicesPvcVoiceIdSamplesSampleId: oc
    .route({
      method: 'POST',
      path: '/v1/voices/pvc/{voice_id}/samples/{sample_id}',
      tags: ['pvc-voices'],
      summary: 'Update Pvc Voice Sample',
      description:
        'Update a PVC voice sample - apply noise removal, select speaker, change trim times or file name.',
      successDescription: 'Successful Response',
    })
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
        remove_background_noise: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If set will remove background noise for voice samples using our audio isolation model. If the samples do not include background noise, it can make the quality worse.',
            ),
            v.metadata({ examples: [true] }),
          ),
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
    .output(AddVoiceResponseModelSchema),
  deleteV1VoicesPvcVoiceIdSamplesSampleId: oc
    .route({
      method: 'DELETE',
      path: '/v1/voices/pvc/{voice_id}/samples/{sample_id}',
      tags: ['pvc-voices'],
      summary: 'Delete Pvc Voice Sample',
      description: 'Delete a sample from a PVC voice.',
      successDescription: 'Successful Response',
    })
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
    .output(DeleteVoiceSampleResponseModelSchema),
  getV1VoicesPvcVoiceIdSamplesSampleIdAudio: oc
    .route({
      method: 'GET',
      path: '/v1/voices/pvc/{voice_id}/samples/{sample_id}/audio',
      tags: ['pvc-voices'],
      summary: 'Retrieve Voice Sample Audio',
      description:
        'Retrieve the first 30 seconds of voice sample audio with or without noise removal.',
      successDescription: 'Successful Response',
    })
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
        remove_background_noise: v.optional(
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
              'If set will remove background noise for voice samples using our audio isolation model. If the samples do not include background noise, it can make the quality worse.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(VoiceSamplePreviewResponseModelSchema),
  getV1VoicesPvcVoiceIdSamplesSampleIdWaveform: oc
    .route({
      method: 'GET',
      path: '/v1/voices/pvc/{voice_id}/samples/{sample_id}/waveform',
      tags: ['pvc-voices'],
      summary: 'Retrieve Voice Sample Visual Waveform',
      description: 'Retrieve the visual waveform of a voice sample.',
      successDescription: 'Successful Response',
    })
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
    .output(VoiceSampleVisualWaveformResponseModelSchema),
  getV1VoicesPvcVoiceIdSamplesSampleIdSpeakers: oc
    .route({
      method: 'GET',
      path: '/v1/voices/pvc/{voice_id}/samples/{sample_id}/speakers',
      tags: ['pvc-voices'],
      summary: 'Retrieve Speaker Separation Status',
      description:
        'Retrieve the status of the speaker separation process and the list of detected speakers if complete.',
      successDescription: 'Successful Response',
    })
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
    .output(SpeakerSeparationResponseModelSchema),
  postV1VoicesPvcVoiceIdSamplesSampleIdSeparateSpeakers: oc
    .route({
      method: 'POST',
      path: '/v1/voices/pvc/{voice_id}/samples/{sample_id}/separate-speakers',
      tags: ['pvc-voices'],
      summary: 'Start Speaker Separation',
      description: 'Start speaker separation process for a sample',
      successDescription: 'Successful Response',
    })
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
    .output(StartSpeakerSeparationResponseModelSchema),
  getV1VoicesPvcVoiceIdSamplesSampleIdSpeakersSpeakerIdAudio: oc
    .route({
      method: 'GET',
      path: '/v1/voices/pvc/{voice_id}/samples/{sample_id}/speakers/{speaker_id}/audio',
      tags: ['pvc-voices'],
      summary: 'Retrieve Separated Speaker Audio',
      description: 'Retrieve the separated audio for a specific speaker.',
      successDescription: 'Successful Response',
    })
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
    .output(SpeakerAudioResponseModelSchema),
  getV1VoicesPvcVoiceIdCaptcha: oc
    .route({
      method: 'GET',
      path: '/v1/voices/pvc/{voice_id}/captcha',
      tags: ['pvc-voices'],
      summary: 'Get Pvc Voice Captcha',
      description: 'Get captcha for PVC voice verification.',
      successDescription: 'Successful Response',
    })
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
    ),
  postV1VoicesPvcVoiceIdCaptcha: oc
    .route({
      method: 'POST',
      path: '/v1/voices/pvc/{voice_id}/captcha',
      tags: ['pvc-voices'],
      summary: 'Verify Pvc Voice Captcha',
      description: 'Submit captcha verification for PVC voice.',
      successDescription: 'Successful Response',
    })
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
    .output(VerifyPVCVoiceCaptchaResponseModelSchema),
  postV1VoicesPvcVoiceIdTrain: oc
    .route({
      method: 'POST',
      path: '/v1/voices/pvc/{voice_id}/train',
      tags: ['pvc-voices'],
      summary: 'Run Pvc Training',
      description: 'Start PVC training process for a voice.',
      successDescription: 'Successful Response',
    })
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
    .output(StartPVCVoiceTrainingResponseModelSchema),
  postV1VoicesPvcVoiceIdVerification: oc
    .route({
      method: 'POST',
      path: '/v1/voices/pvc/{voice_id}/verification',
      tags: ['pvc-voices'],
      summary: 'Request Manual Verification',
      description: 'Request manual verification for a PVC voice.',
      successDescription: 'Successful Response',
    })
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
    .output(RequestPVCManualVerificationResponseModelSchema),
  getV1FlowsVideo: oc
    .route({
      method: 'GET',
      path: '/v1/flows/video',
      tags: ['Flows', 'Video'],
      summary: 'List Video Generations',
      description: 'List the video generations created through this API, newest first.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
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
              "Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page.",
            ),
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
              '30',
            ),
            v.description('How many generations to return per page.'),
            v.metadata({ default: 30 }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.union([
              v.picklist(['pending', 'generating', 'completed', 'failed']),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Only return generations with this lifecycle status.'),
          ),
        ),
        model_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Only return generations of this model.'),
          ),
        ),
      }),
    )
    .output(MediaGenerationListResponseSchema),
  postV1FlowsVideo: oc
    .route({
      method: 'POST',
      path: '/v1/flows/video',
      tags: ['Flows', 'Video'],
      summary: 'Create Video Generation',
      description: 'Start a video generation with the selected model.',
      successDescription: 'Successful Response',
    })
    .input(VideoGenerationRequestSchema)
    .output(MediaGenerationCreateResponseSchema),
  getV1FlowsVideoGenerationId: oc
    .route({
      method: 'GET',
      path: '/v1/flows/video/{generation_id}',
      tags: ['Flows', 'Video'],
      summary: 'Get Video Generation',
      description:
        'Retrieve the status of a video generation, and retrieve its output URL once completed.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ generation_id: v.string() }))
    .output(MediaGenerationResponseSchema),
  getV1FlowsImage: oc
    .route({
      method: 'GET',
      path: '/v1/flows/image',
      tags: ['Flows', 'Image'],
      summary: 'List Image Generations',
      description: 'List the image generations created through this API, newest first.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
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
              "Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page.",
            ),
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
              '30',
            ),
            v.description('How many generations to return per page.'),
            v.metadata({ default: 30 }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.union([
              v.picklist(['pending', 'generating', 'completed', 'failed']),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Only return generations with this lifecycle status.'),
          ),
        ),
        model_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Only return generations of this model.'),
          ),
        ),
      }),
    )
    .output(MediaGenerationListResponseSchema),
  postV1FlowsImage: oc
    .route({
      method: 'POST',
      path: '/v1/flows/image',
      tags: ['Flows', 'Image'],
      summary: 'Create Image Generation',
      description: 'Start an image generation with the selected model.',
      successDescription: 'Successful Response',
    })
    .input(ImageGenerationRequestSchema)
    .output(MediaGenerationCreateResponseSchema),
  getV1FlowsImageGenerationId: oc
    .route({
      method: 'GET',
      path: '/v1/flows/image/{generation_id}',
      tags: ['Flows', 'Image'],
      summary: 'Get Image Generation',
      description:
        'Retrieve the status of an image generation, and retrieve its output URL once completed.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ generation_id: v.string() }))
    .output(MediaGenerationResponseSchema),
  getV1FlowsTextToSpeech: oc
    .route({
      method: 'GET',
      path: '/v1/flows/text-to-speech',
      tags: ['Flows', 'Text to Speech'],
      summary: 'List Speech Generations',
      description: 'List the speech generations created through this API, newest first.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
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
              "Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page.",
            ),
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
              '30',
            ),
            v.description('How many generations to return per page.'),
            v.metadata({ default: 30 }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.union([
              v.picklist(['pending', 'generating', 'completed', 'failed']),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Only return generations with this lifecycle status.'),
          ),
        ),
        model_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Only return generations of this model.'),
          ),
        ),
      }),
    )
    .output(MediaGenerationListResponseSchema),
  postV1FlowsTextToSpeech: oc
    .route({
      method: 'POST',
      path: '/v1/flows/text-to-speech',
      tags: ['Flows', 'Text to Speech'],
      summary: 'Create Speech Generation',
      description:
        'Start a speech generation with the selected model. Charged per character via text-to-speech billing. Use this over `/v1/text-to-speech` for the asynchronous generation lifecycle or for models not offered there; for direct, synchronous speech synthesis, prefer `/v1/text-to-speech`.',
      successDescription: 'Successful Response',
    })
    .input(TextToSpeechGenerationRequestSchema)
    .output(MediaGenerationCreateResponseSchema),
  getV1FlowsTextToSpeechGenerationId: oc
    .route({
      method: 'GET',
      path: '/v1/flows/text-to-speech/{generation_id}',
      tags: ['Flows', 'Text to Speech'],
      summary: 'Get Speech Generation',
      description:
        'Retrieve the status of a speech generation, and retrieve its output URL once completed.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ generation_id: v.string() }))
    .output(MediaGenerationResponseSchema),
  getV1FlowsTemplatesTemplateIdRuns: oc
    .route({
      method: 'GET',
      path: '/v1/flows/templates/{template_id}/runs',
      tags: ['Flows', 'Templates'],
      summary: 'List Template Runs',
      description: "List this template's runs created through this API, newest first.",
      successDescription: 'Successful Response',
    })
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
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              "Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page.",
            ),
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
              '30',
            ),
            v.description('How many runs to return per page.'),
            v.metadata({ default: 30 }),
          ),
        ),
        version_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Only return runs of this template version id.'),
          ),
        ),
      }),
    )
    .output(TemplateRunListResponseSchema),
  postV1FlowsTemplatesTemplateIdRuns: oc
    .route({
      method: 'POST',
      path: '/v1/flows/templates/{template_id}/runs',
      tags: ['Flows', 'Templates'],
      summary: 'Create Template Run',
      description:
        'Start a run of a flows template. Pass `version_id` to pin a snapshot, or omit it / pass `latest` to run the latest published version. Set input values under `inputs`, keyed by input port id. The response is the run in its initial state, with every output already listed under its port id in `outputs`. Include `webhook` to receive a `flows_template_run` event carrying the finished run once its `status` is `completed` or `failed`; this is the recommended way to wait. Without one, fetch `GET /v1/flows/templates/{template_id}/runs/{run_id}` at a modest interval until the `status` is terminal.',
      successDescription: 'Successful Response',
    })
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
    .output(TemplateRunResponseSchema),
  getV1FlowsTemplatesTemplateIdRunsRunId: oc
    .route({
      method: 'GET',
      path: '/v1/flows/templates/{template_id}/runs/{run_id}',
      tags: ['Flows', 'Templates'],
      summary: 'Get Template Run',
      description:
        "Retrieve a template run: its `status`, rolled up from its outputs, and each output's own status and download URL once completed.",
      successDescription: 'Successful Response',
    })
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
    .output(TemplateRunResponseSchema),
  getV1FlowsTemplates: oc
    .route({
      method: 'GET',
      path: '/v1/flows/templates',
      tags: ['Flows', 'Templates'],
      summary: 'List Templates',
      description:
        "List the published flows templates in your workspace, together with each runnable version's inputs and outputs. Use the ids here as `template_id` / `version_id` on `POST /v1/flows/templates/{template_id}/runs`. Versions built on models that are not available to you through the API are left out, so `versions` is empty when none of a template's published versions is runnable through this API. Templates shared with you by link, or published to Explore from another workspace, are not listed but can still be fetched and run by `template_id`.",
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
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
              "Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page.",
            ),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(25),
              ),
              '10',
            ),
            v.description(
              "How many templates to return per page. Lower than the run list's ceiling because each row expands its versions' input and output schemas.",
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        versions_per_template: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 10 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(10),
              ),
              '3',
            ),
            v.description(
              "How many of each template's published versions to return, newest first. `has_more_versions` tells you when a template has more.",
            ),
            v.metadata({ default: 3 }),
          ),
        ),
        search: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(100)),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Only return templates whose name or description contains this text.'),
          ),
        ),
      }),
    )
    .output(TemplateListResponseSchema),
  getV1FlowsTemplatesTemplateId: oc
    .route({
      method: 'GET',
      path: '/v1/flows/templates/{template_id}',
      tags: ['Flows', 'Templates'],
      summary: 'Get Template',
      description:
        "Retrieve one flows template, together with each runnable version's inputs and outputs. `versions` is empty when no published version is runnable through this API. Works for any template you can open, including templates shared with you by link or published to Explore from another workspace, which `GET /v1/flows/templates` does not list.",
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        template_id: v.pipe(
          v.string(),
          v.description(
            'The ID of the template, as shown in the ElevenLabs app or by `GET /v1/flows/templates`.',
          ),
        ),
        versions_per_template: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 10 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(10),
              ),
              '10',
            ),
            v.description(
              "How many of each template's published versions to return, newest first. `has_more_versions` tells you when a template has more.",
            ),
            v.metadata({ default: 10 }),
          ),
        ),
      }),
    )
    .output(TemplateSummarySchema),
  getV1Assets: oc
    .route({
      method: 'GET',
      path: '/v1/assets',
      tags: ['Assets'],
      summary: 'List Assets',
      description: 'List assets in the workspace, most recently created first.',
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
              '30',
            ),
            v.description('Number of assets to return.'),
            v.metadata({ default: 30 }),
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
              "Token from a previous response's `next_cursor`. Omit to fetch the first page.",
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
            v.description('Optional free-text search filter over asset names.'),
          ),
        ),
      }),
    )
    .output(AssetListResponseSchema),
  postV1Assets: oc
    .route({
      method: 'POST',
      path: '/v1/assets',
      tags: ['Assets'],
      summary: 'Upload Asset',
      description: 'Upload a new asset.',
      successDescription: 'Successful Response',
    })
    .output(AssetResponseSchema),
  getV1AssetsAssetId: oc
    .route({
      method: 'GET',
      path: '/v1/assets/{asset_id}',
      tags: ['Assets'],
      summary: 'Get Asset',
      description: 'Retrieve a single asset by ID.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        asset_id: v.pipe(
          v.string(),
          v.description('ID of the asset.'),
          v.metadata({ examples: ['5xM2KqOnZyce22SPZ9d4'] }),
        ),
      }),
    )
    .output(AssetResponseSchema),
  deleteV1AssetsAssetId: oc
    .route({
      method: 'DELETE',
      path: '/v1/assets/{asset_id}',
      tags: ['Assets'],
      summary: 'Delete Asset',
      description: 'Delete an asset by ID.',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        asset_id: v.pipe(
          v.string(),
          v.description('ID of the asset.'),
          v.metadata({ examples: ['5xM2KqOnZyce22SPZ9d4'] }),
        ),
      }),
    ),
  postV1WorkspaceAnalyticsQueryUsageByProductOverTime: oc
    .route({
      method: 'POST',
      path: '/v1/workspace/analytics/query/usage-by-product-over-time',
      tags: ['access:all'],
      summary: 'Get Workspace Usage',
      description:
        'Returns credit usage broken down by product type over time, for workspaces billed in credits. The response is a tabular structure with columns, column_types, column_units, and rows. Some id columns also get a display-name column, such as user_label or voice_name, appended after the existing columns. For workspaces billed by cost, ranges that reach the date the workspace moved to cost billing return an error; use /v1/workspace/analytics/usage instead.',
      successDescription: 'Successful Response',
    })
    .input(BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostSchema)
    .output(WorkspaceAnalyticsQueryResponseModelSchema),
  postV1WorkspaceAnalyticsUsage: oc
    .route({
      method: 'POST',
      path: '/v1/workspace/analytics/usage',
      tags: ['access:all'],
      summary: 'Get Workspace Cost Usage',
      description:
        "Returns the base cost of the workspace's usage over time, bucketed by UTC day. The response is a tabular structure with columns, column_types, column_units, and rows, with one row per group and bucket. `total_cost` is the base cost in the workspace's currency (excluding overage surcharges) and `total_charge_count` is the billed quantity. Usage can be grouped or filtered by at most two of `user_id`, `hashed_xi_api_key`, `region`, `reporting_workspace_id`, `billing_group_id`, `product_type`, `surface` and `actor`, and grouping by two of them requires an `eq` or `in` filter on one. `model`, `request_source`, `fiat_charge_type` and `fiat_currency` can always be added. Some id columns also get a display-name column, such as user_label, appended after the existing columns.",
      successDescription: 'Successful Response',
    })
    .input(BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostSchema)
    .output(WorkspaceAnalyticsQueryResponseModelSchema),
  postV1WorkspaceAnalyticsRequests: oc
    .route({
      method: 'POST',
      path: '/v1/workspace/analytics/requests',
      tags: ['access:all'],
      summary: 'List Api Requests',
      description:
        'Returns a list of API requests. Supports filtering by time range, column filters, and search terms. At least one of start_time or end_time must be provided. An optional sort parameter controls timestamp ordering. Results are ordered by timestamp. Descending if end_time is used, ascending if start_time is used. The response is a tabular structure with columns, column_types, column_units, and rows.',
      successDescription: 'Successful Response',
    })
    .input(BodyListAPIRequestsV1WorkspaceAnalyticsRequestsPostSchema)
    .output(WorkspaceAnalyticsQueryResponseModelSchema),
  postV1WorkspaceWebhooksWebhookIdTest: oc
    .route({
      method: 'POST',
      path: '/v1/workspace/webhooks/{webhook_id}/test',
      summary: 'Send Test Webhook Event',
      description:
        "Sends a sample event of the given type to the webhook once and returns the endpoint's status code, response time, content type and response size. Test events are signed like real ones, are never retried, and share a limit of 10 per webhook per minute with redeliveries.",
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        webhook_id: v.pipe(v.string(), v.description('The ID of the webhook.')),
        webhook_type: WebhookTypesSchema,
      }),
    )
    .output(WebhookSendResultResponseModelSchema),
  postV1WorkspaceWebhooksWebhookIdDeliveriesDeliveryIdRedeliver: oc
    .route({
      method: 'POST',
      path: '/v1/workspace/webhooks/{webhook_id}/deliveries/{delivery_id}/redeliver',
      summary: 'Redeliver Webhook Delivery',
      description:
        "Sends a stored delivery again, once, with the same delivery ID, a new signature and an ElevenLabs-Webhook-Redelivery header. A retry that is already scheduled is still sent. Redelivering needs permission to manage webhooks and a web session, and the delivery's payload must be stored. Redeliveries and test events share a limit of 10 per webhook per minute.",
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        webhook_id: v.pipe(v.string(), v.description('The ID of the webhook.')),
        delivery_id: v.pipe(v.string(), v.description('The ID of the delivery to send again.')),
      }),
    )
    .output(WebhookSendResultResponseModelSchema),
  getV1ReceptionServices: oc
    .route({
      method: 'GET',
      path: '/v1/reception/services',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Get All Services',
      description: 'Get all services for the current workspace with optional filters',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        staff_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Only services this staff member performs.'),
            v.metadata({ examples: ['staff_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
          ),
        ),
        asset_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Only services that book this asset.'),
            v.metadata({ examples: ['asset_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
          ),
        ),
        is_active: v.optional(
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
            v.description('Only active (`true`) or inactive (`false`) services.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  ReceptionServiceKindSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Only services of this kind.'),
          ),
        ),
      }),
    )
    .output(v.array(ReceptionServiceSchema)),
  postV1ReceptionServices: oc
    .route({
      method: 'POST',
      path: '/v1/reception/services',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Create Service',
      description: 'Create a new service',
      successDescription: 'Successful Response',
    })
    .input(ReceptionCreateServiceRequestSchema)
    .output(ReceptionServiceSchema),
  getV1ReceptionServicesServiceId: oc
    .route({
      method: 'GET',
      path: '/v1/reception/services/{service_id}',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Get Service',
      description: 'Get a specific service by ID',
      successDescription: 'Successful Response',
    })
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
    .output(ReceptionServiceSchema),
  putV1ReceptionServicesServiceId: oc
    .route({
      method: 'PUT',
      path: '/v1/reception/services/{service_id}',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Update Service',
      description: 'Update an existing service. Only the fields sent are changed.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        service_id: v.pipe(
          v.string(),
          v.description(
            'ID of the service. Returned when you create one; list them with `GET /v1/reception/services`.',
          ),
          v.metadata({ examples: ['service_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
        pricing_mode: v.optional(PricingModeSchema),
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
        name: v.optional(StrippedStrSchema),
        description: v.optional(StrippedStrSchema),
        variants: v.optional(
          v.pipe(
            v.array(ReceptionServiceVariantSchema),
            v.description(
              "Bookable options for this service. Always non-empty; `variants[0]` is the default option shown when callers don't pick a specific variant. Each entry has its own duration and (optional) price, and uniqueness is keyed by duration.",
            ),
          ),
        ),
        kind: v.optional(ReceptionServiceKindSchema),
        buffer_minutes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Turnover/cleanup time reserved after each booking. Applies to every service kind; default 0 means no buffer.',
            ),
            v.metadata({ examples: [15] }),
          ),
        ),
        service_location: v.optional(ServiceLocationTypeSchema),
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
    .output(ReceptionServiceUpdateResponseSchema),
  deleteV1ReceptionServicesServiceId: oc
    .route({
      method: 'DELETE',
      path: '/v1/reception/services/{service_id}',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Delete Service',
      description: 'Delete a service',
      successDescription: 'Successful Response',
    })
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
    .output(v.record(v.string(), v.string())),
  postV1ReceptionServicesServiceIdConfirmUpdate: oc
    .route({
      method: 'POST',
      path: '/v1/reception/services/{service_id}/confirm-update',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Confirm Service Update',
      description:
        'Save a service update that changes the price of existing bookings. Optionally reprice future bookings.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        service_id: v.pipe(
          v.string(),
          v.description(
            'ID of the service. Returned when you create one; list them with `GET /v1/reception/services`.',
          ),
          v.metadata({ examples: ['service_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
        reprice: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description("Also update the price on the service's future bookings."),
          ),
        ),
        pricing_mode: v.optional(PricingModeSchema),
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
        name: v.optional(StrippedStrSchema),
        description: v.optional(StrippedStrSchema),
        variants: v.optional(
          v.pipe(
            v.array(ReceptionServiceVariantSchema),
            v.description(
              "Bookable options for this service. Always non-empty; `variants[0]` is the default option shown when callers don't pick a specific variant. Each entry has its own duration and (optional) price, and uniqueness is keyed by duration.",
            ),
          ),
        ),
        kind: v.optional(ReceptionServiceKindSchema),
        buffer_minutes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Turnover/cleanup time reserved after each booking. Applies to every service kind; default 0 means no buffer.',
            ),
            v.metadata({ examples: [15] }),
          ),
        ),
        service_location: v.optional(ServiceLocationTypeSchema),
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
    .output(ReceptionServiceUpdateResponseSchema),
  getV1ReceptionAssets: oc
    .route({
      method: 'GET',
      path: '/v1/reception/assets',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Get All Assets',
      description: "List the workspace's bookable assets, such as rooms or equipment.",
      successDescription: 'Successful Response',
    })
    .output(v.array(ReceptionAssetResourceSchema)),
  postV1ReceptionAssets: oc
    .route({
      method: 'POST',
      path: '/v1/reception/assets',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Create Asset',
      description: 'Create a bookable asset, such as a room or a piece of equipment.',
      successDescription: 'Successful Response',
    })
    .input(ReceptionCreateAssetRequestSchema)
    .output(ReceptionAssetResourceSchema),
  getV1ReceptionAssetsAssetId: oc
    .route({
      method: 'GET',
      path: '/v1/reception/assets/{asset_id}',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Get Asset',
      description: 'Get an asset by ID.',
      successDescription: 'Successful Response',
    })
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
    .output(ReceptionAssetResourceSchema),
  putV1ReceptionAssetsAssetId: oc
    .route({
      method: 'PUT',
      path: '/v1/reception/assets/{asset_id}',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Update Asset',
      description: 'Update an asset. Only the fields sent are changed.',
      successDescription: 'Successful Response',
    })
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
        name: v.optional(StrippedStrSchema),
        description: v.optional(StrippedStrSchema),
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
        customer_facing_name: v.optional(StrippedStrSchema),
      }),
    )
    .output(ReceptionAssetResourceSchema),
  deleteV1ReceptionAssetsAssetId: oc
    .route({
      method: 'DELETE',
      path: '/v1/reception/assets/{asset_id}',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Delete Asset',
      description: 'Delete an asset.',
      successDescription: 'Successful Response',
    })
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
    .output(v.record(v.string(), v.string())),
  getV1ReceptionProducts: oc
    .route({
      method: 'GET',
      path: '/v1/reception/products',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Get All Products',
      description: "List the workspace's products, optionally filtered by group or active state.",
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        group: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Only products filed under the group with this label.'),
            v.metadata({ examples: ['Drinks'] }),
          ),
        ),
        is_active: v.optional(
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
            v.description('Only active (`true`) or inactive (`false`) products.'),
          ),
        ),
      }),
    )
    .output(v.array(ReceptionProductSchema)),
  postV1ReceptionProducts: oc
    .route({
      method: 'POST',
      path: '/v1/reception/products',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Create Product',
      description:
        'Create a product the receptionist can quote and take orders for. A product created with `track_quantity` starts with nothing on hand; add stock with the stock endpoints.',
      successDescription: 'Successful Response',
    })
    .input(ReceptionCreateProductRequestSchema)
    .output(ReceptionProductSchema),
  getV1ReceptionProductsProductId: oc
    .route({
      method: 'GET',
      path: '/v1/reception/products/{product_id}',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Get Product',
      description: 'Get a product by ID.',
      successDescription: 'Successful Response',
    })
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
    .output(ReceptionProductSchema),
  putV1ReceptionProductsProductId: oc
    .route({
      method: 'PUT',
      path: '/v1/reception/products/{product_id}',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Update Product',
      description:
        "Update a product's catalog fields. Only the fields sent are changed. On-hand quantities are not part of this call; use the stock endpoints.",
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        product_id: v.pipe(
          v.string(),
          v.description(
            'ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.',
          ),
          v.metadata({ examples: ['product_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
        pricing_mode: v.optional(PricingModeSchema),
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
        name: v.optional(StrippedStrSchema),
        description: v.optional(StrippedStrSchema),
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
    .output(ReceptionProductSchema),
  deleteV1ReceptionProductsProductId: oc
    .route({
      method: 'DELETE',
      path: '/v1/reception/products/{product_id}',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Delete Product',
      description: 'Delete a product.',
      successDescription: 'Successful Response',
    })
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
    .output(v.record(v.string(), v.string())),
  patchV1ReceptionProductsProductIdStock: oc
    .route({
      method: 'PATCH',
      path: '/v1/reception/products/{product_id}/stock',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Update Product Stock',
      description:
        'Set the on-hand quantity of a counted product at one location. Rejected with a 409 if it changed since `expected_on_hand` was read.',
      successDescription: 'Successful Response',
    })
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
    .output(ReceptionProductSchema),
  postV1ReceptionProductsProductIdStockAdjust: oc
    .route({
      method: 'POST',
      path: '/v1/reception/products/{product_id}/stock/adjust',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Adjust Product Stock',
      description:
        'Add to or subtract from the on-hand quantity of a counted product at one location, without overwriting orders taken at the same time.',
      successDescription: 'Successful Response',
    })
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
    .output(ReceptionProductSchema),
  getV1ReceptionStaff: oc
    .route({
      method: 'GET',
      path: '/v1/reception/staff',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Get All Staff',
      description: 'Get all staff for the current workspace',
      successDescription: 'Successful Response',
    })
    .output(v.array(ReceptionStaffResourceSchema)),
  postV1ReceptionStaff: oc
    .route({
      method: 'POST',
      path: '/v1/reception/staff',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Create Staff Member',
      description: 'Create a new staff member',
      successDescription: 'Successful Response',
    })
    .input(ReceptionCreateStaffRequestSchema)
    .output(ReceptionStaffResourceSchema),
  getV1ReceptionStaffStaffId: oc
    .route({
      method: 'GET',
      path: '/v1/reception/staff/{staff_id}',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Get Staff Member',
      description: 'Get a specific staff member by ID',
      successDescription: 'Successful Response',
    })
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
    .output(ReceptionStaffResourceSchema),
  putV1ReceptionStaffStaffId: oc
    .route({
      method: 'PUT',
      path: '/v1/reception/staff/{staff_id}',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Update Staff Member',
      description: 'Update an existing staff member. Only the fields sent are changed.',
      successDescription: 'Successful Response',
    })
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
        name: v.optional(StrippedStrSchema),
        description: v.optional(StrippedStrSchema),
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
        phone: v.optional(PhoneNumberOptionalSchema),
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
        customer_facing_name: v.optional(StrippedStrSchema),
      }),
    )
    .output(ReceptionStaffResourceSchema),
  deleteV1ReceptionStaffStaffId: oc
    .route({
      method: 'DELETE',
      path: '/v1/reception/staff/{staff_id}',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Delete Staff Member',
      description: 'Delete a staff member',
      successDescription: 'Successful Response',
    })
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
    .output(v.record(v.string(), v.string())),
  getV1ReceptionCustomerFacingAgents: oc
    .route({
      method: 'GET',
      path: '/v1/reception/customer-facing-agents',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'List Receptionists',
      description: 'List every customer-facing receptionist for the workspace.',
      successDescription: 'Successful Response',
    })
    .output(v.array(ReceptionCustomerFacingAgentResponseSchema)),
  patchV1ReceptionCustomerFacingAgentsAgentId: oc
    .route({
      method: 'PATCH',
      path: '/v1/reception/customer-facing-agents/{agent_id}',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Update Receptionist',
      description: "Update a receptionist's display name, config and/or widget appearance.",
      successDescription: 'Successful Response',
    })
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
    .output(ReceptionCustomerFacingAgentResponseSchema),
  postV1ReceptionCustomerFacingAgentsAgentIdActivate: oc
    .route({
      method: 'POST',
      path: '/v1/reception/customer-facing-agents/{agent_id}/activate',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Activate Receptionist',
      description:
        'Re-activate a deactivated receptionist. Fails with `quota_exceeded` when the plan has no free receptionist slot.',
      successDescription: 'Successful Response',
    })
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
    .output(ReceptionCustomerFacingAgentResponseSchema),
  postV1ReceptionCustomerFacingAgentsAgentIdRules: oc
    .route({
      method: 'POST',
      path: '/v1/reception/customer-facing-agents/{agent_id}/rules',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Add Rule',
      description: 'Add a behavioral rule to the named receptionist.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description(
            'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
          ),
          v.metadata({ examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
        title: StrippedStrSchema,
        description: StrippedStrSchema,
        priority: v.optional(RulePrioritySchema),
      }),
    )
    .output(AgentRuleSchema),
  putV1ReceptionCustomerFacingAgentsAgentIdRulesRuleId: oc
    .route({
      method: 'PUT',
      path: '/v1/reception/customer-facing-agents/{agent_id}/rules/{rule_id}',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Update Rule',
      description:
        'Replace an existing rule on the named receptionist. Send every field: an omitted `priority` resets to `strict`.',
      successDescription: 'Successful Response',
    })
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
        title: StrippedStrSchema,
        description: StrippedStrSchema,
        priority: v.optional(RulePrioritySchema),
      }),
    )
    .output(AgentRuleSchema),
  deleteV1ReceptionCustomerFacingAgentsAgentIdRulesRuleId: oc
    .route({
      method: 'DELETE',
      path: '/v1/reception/customer-facing-agents/{agent_id}/rules/{rule_id}',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Delete Rule',
      description: 'Delete a rule from the named receptionist.',
      successDescription: 'Successful Response',
    })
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
    .output(v.record(v.string(), v.string())),
  getV1ReceptionCustomerFacingAgentsAgentIdProcedures: oc
    .route({
      method: 'GET',
      path: '/v1/reception/customer-facing-agents/{agent_id}/procedures',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'List Procedures',
      description:
        'List the procedures (SOPs) on the named receptionist, with the tools each one is missing.',
      successDescription: 'Successful Response',
    })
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
    .output(v.array(ReceptionProcedureResponseSchema)),
  postV1ReceptionCustomerFacingAgentsAgentIdProcedures: oc
    .route({
      method: 'POST',
      path: '/v1/reception/customer-facing-agents/{agent_id}/procedures',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Add Procedure',
      description: 'Add a procedure (SOP) to the named receptionist.',
      successStatus: 201,
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description(
            'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
          ),
          v.metadata({ examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
        name: StrippedStrSchema,
        trigger: StrippedStrSchema,
        body: v.optional(
          v.pipe(
            v.optional(v.pipe(v.string(), v.maxCodePoints(40000)), ''),
            v.description('Step-by-step instructions, as markdown.'),
            v.metadata({
              examples: [
                "1. Ask for the caller's name and order number.\n2. Look up the order and read back its status.",
              ],
            }),
          ),
        ),
      }),
    )
    .output(ReceptionProcedureSchema),
  putV1ReceptionCustomerFacingAgentsAgentIdProceduresProcedureId: oc
    .route({
      method: 'PUT',
      path: '/v1/reception/customer-facing-agents/{agent_id}/procedures/{procedure_id}',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Update Procedure',
      description:
        'Replace an existing procedure on the named receptionist. Send every field: an omitted `body` resets to empty.',
      successDescription: 'Successful Response',
    })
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
        name: StrippedStrSchema,
        trigger: StrippedStrSchema,
        body: v.optional(
          v.pipe(
            v.optional(v.pipe(v.string(), v.maxCodePoints(40000)), ''),
            v.description('Step-by-step instructions, as markdown.'),
            v.metadata({
              examples: [
                "1. Ask for the caller's name and order number.\n2. Look up the order and read back its status.",
              ],
            }),
          ),
        ),
      }),
    )
    .output(ReceptionProcedureSchema),
  deleteV1ReceptionCustomerFacingAgentsAgentIdProceduresProcedureId: oc
    .route({
      method: 'DELETE',
      path: '/v1/reception/customer-facing-agents/{agent_id}/procedures/{procedure_id}',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Delete Procedure',
      description: 'Delete a procedure from the named receptionist.',
      successDescription: 'Successful Response',
    })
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
    .output(v.record(v.string(), v.string())),
  postV1ReceptionCustomerFacingAgentsAgentIdTransferRules: oc
    .route({
      method: 'POST',
      path: '/v1/reception/customer-facing-agents/{agent_id}/transfer-rules',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Add Transfer Rule',
      description: 'Add a phone forwarding rule to the named receptionist.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description(
            'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
          ),
          v.metadata({ examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
        label: StrippedStrSchema,
        phone_number: PhoneNumberSchema,
        condition: StrippedStrSchema,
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
    .output(ReceptionTransferRuleSchema),
  putV1ReceptionCustomerFacingAgentsAgentIdTransferRulesRuleId: oc
    .route({
      method: 'PUT',
      path: '/v1/reception/customer-facing-agents/{agent_id}/transfer-rules/{rule_id}',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Update Transfer Rule',
      description:
        'Replace an existing transfer rule on the named receptionist. Send every field: an omitted `post_dial_digits` clears it.',
      successDescription: 'Successful Response',
    })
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
        label: StrippedStrSchema,
        phone_number: PhoneNumberSchema,
        condition: StrippedStrSchema,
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
    .output(ReceptionTransferRuleSchema),
  deleteV1ReceptionCustomerFacingAgentsAgentIdTransferRulesRuleId: oc
    .route({
      method: 'DELETE',
      path: '/v1/reception/customer-facing-agents/{agent_id}/transfer-rules/{rule_id}',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Delete Transfer Rule',
      description: 'Delete a transfer rule from the named receptionist.',
      successDescription: 'Successful Response',
    })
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
    .output(v.record(v.string(), v.string())),
  getV1ReceptionPronunciationRules: oc
    .route({
      method: 'GET',
      path: '/v1/reception/pronunciation-rules',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Get Pronunciation Rules',
      description: "Get how the receptionists say this business's words on calls.",
      successDescription: 'Successful Response',
    })
    .output(ReceptionPronunciationRulesResponseSchema),
  putV1ReceptionPronunciationRules: oc
    .route({
      method: 'PUT',
      path: '/v1/reception/pronunciation-rules',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Set Pronunciation Rules',
      description:
        "Replace how the receptionists say this business's words on calls. Send the full list; an empty list clears the rules.",
      successDescription: 'Successful Response',
    })
    .input(ReceptionSetPronunciationRulesRequestSchema)
    .output(ReceptionPronunciationRulesResponseSchema),
  getV1ReceptionPhoneNumbersAssignments: oc
    .route({
      method: 'GET',
      path: '/v1/reception/phone-numbers/assignments',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'List Phone Numbers',
      description:
        "List the workspace's phone numbers and the receptionist each one rings. A number with no `customer_facing_agent_id` is held by the workspace but not attached to a receptionist yet.",
      successDescription: 'Successful Response',
    })
    .output(v.array(ReceptionPhoneAssignmentSchema)),
  postV1ReceptionPhoneNumbersAssignments: oc
    .route({
      method: 'POST',
      path: '/v1/reception/phone-numbers/assignments',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Assign Phone Number',
      description:
        "Give a receptionist a phone number. A number the workspace already holds but has not attached is used first. Otherwise, in the US and Canada, a number with one of the requested `area_codes` is taken from the pool or bought, falling back to any number in the business's country. In countries that require paperwork, the number is issued right away but takes public calls only once the workspace's own registration is approved (see `accepts_public_calls`). Counts toward the plan's phone number limit, and free plans can take only a few new numbers a day. Returns 404 when no number is available and 403 `telephony_managed_by_reseller` when the reseller supplies the workspace's numbers from its own Twilio account or SIP trunk and none is free.",
      successStatus: 201,
      successDescription: 'Successful Response',
    })
    .input(CreatePhoneAssignmentRequestSchema)
    .output(ReceptionPhoneAssignmentSchema),
  deleteV1ReceptionPhoneNumbersAssignmentsPhoneAssignmentId: oc
    .route({
      method: 'DELETE',
      path: '/v1/reception/phone-numbers/assignments/{phone_assignment_id}',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Release Phone Number',
      description:
        "Remove a phone number from the workspace. A pool number goes back to the pool it came from. A number the business brought from its own Twilio account, or one issued in a country that requires paperwork, is released at Twilio and cannot be recovered. Returns 403 `telephony_managed_by_reseller` when the reseller supplies the workspace's numbers from its own Twilio account or SIP trunk.",
      successStatus: 204,
      successDescription: 'Successful Response',
    })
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
    ),
  patchV1ReceptionPhoneNumbersAssignmentsPhoneAssignmentId: oc
    .route({
      method: 'PATCH',
      path: '/v1/reception/phone-numbers/assignments/{phone_assignment_id}',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Move Phone Number',
      description:
        'Move a phone number to a different receptionist in the same workspace, which answers its calls from then on. Returns 409 `phone_number_not_attached` for a number no receptionist answers yet (attach it with `POST /v1/reception/phone-numbers/assignments`).',
      successDescription: 'Successful Response',
    })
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
    .output(ReceptionPhoneAssignmentSchema),
  getV1ReceptionHolidays: oc
    .route({
      method: 'GET',
      path: '/v1/reception/holidays',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Get All Holidays',
      description:
        'Get all holidays/time-off entries for the current workspace with optional filters',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        start_unix: v.optional(
          v.pipe(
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
            v.description('Filter entries overlapping from this timestamp'),
          ),
        ),
        end_unix: v.optional(
          v.pipe(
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
            v.description('Filter entries overlapping before this timestamp'),
          ),
        ),
        time_off_type: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  TimeOffTypeSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Filter by type: location, staff, or asset'),
          ),
        ),
        resource_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter by associated resource ID (staff/asset)'),
          ),
        ),
        location_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter by location ID'),
          ),
        ),
      }),
    )
    .output(v.array(HolidayResponseModelSchema)),
  postV1ReceptionHolidays: oc
    .route({
      method: 'POST',
      path: '/v1/reception/holidays',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Create Holiday',
      description: 'Create a new holiday',
      successDescription: 'Successful Response',
    })
    .input(ReceptionCreateHolidayRequestSchema)
    .output(HolidayResponseModelSchema),
  getV1ReceptionHolidaysHolidayId: oc
    .route({
      method: 'GET',
      path: '/v1/reception/holidays/{holiday_id}',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Get Holiday',
      description: 'Get a specific holiday by ID',
      successDescription: 'Successful Response',
    })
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
    .output(HolidayResponseModelSchema),
  putV1ReceptionHolidaysHolidayId: oc
    .route({
      method: 'PUT',
      path: '/v1/reception/holidays/{holiday_id}',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Update Holiday',
      description: 'Update an existing holiday. Only the fields sent are changed.',
      successDescription: 'Successful Response',
    })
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
        start_date: v.optional(DateModelSchema),
        end_date: v.optional(DateModelSchema),
        holiday_type: v.optional(HolidayTypeSchema),
        override_hours: v.optional(
          v.pipe(
            v.union([v.array(TimeRangeModelSchema), v.null()]),
            v.description("Replacement working hours when holiday_type is 'override'."),
          ),
        ),
        time_off_type: v.optional(TimeOffTypeSchema),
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
    .output(HolidayResponseModelSchema),
  deleteV1ReceptionHolidaysHolidayId: oc
    .route({
      method: 'DELETE',
      path: '/v1/reception/holidays/{holiday_id}',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Delete Holiday',
      description: 'Delete a holiday',
      successDescription: 'Successful Response',
    })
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
    .output(v.record(v.string(), v.string())),
  getV1ReceptionLocations: oc
    .route({
      method: 'GET',
      path: '/v1/reception/locations',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'List Locations',
      description: 'List all business locations.',
      successDescription: 'Successful Response',
    })
    .output(v.array(ReceptionLocationResponseSchema)),
  postV1ReceptionLocations: oc
    .route({
      method: 'POST',
      path: '/v1/reception/locations',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Create Location',
      description: 'Add a new business location.',
      successDescription: 'Successful Response',
    })
    .input(ReceptionLocationRequestSchema)
    .output(ReceptionLocationResponseSchema),
  getV1ReceptionLocationsLocationId: oc
    .route({
      method: 'GET',
      path: '/v1/reception/locations/{location_id}',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Get Location',
      description: 'Get a single location by ID.',
      successDescription: 'Successful Response',
    })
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
    .output(ReceptionLocationResponseSchema),
  putV1ReceptionLocationsLocationId: oc
    .route({
      method: 'PUT',
      path: '/v1/reception/locations/{location_id}',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Update Location',
      description: 'Update an existing location. Only the fields sent are changed.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        location_id: v.pipe(
          v.string(),
          v.description(
            'ID of the location. Returned when you create one; list them with `GET /v1/reception/locations`.',
          ),
          v.metadata({ examples: ['location_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
        name: v.optional(StrippedStrSchema),
        address: v.optional(StrippedStrSchema),
        notes: v.optional(StrippedStrSchema),
        operating_hours: v.optional(
          v.pipe(
            v.union([WorkingHoursSchema, v.null()]),
            v.description(
              'Per-location operating hours. On create, omit to have the server prefill from the most recently added active location.',
            ),
          ),
        ),
        customer_facing_name: v.optional(StrippedStrSchema),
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
    .output(ReceptionLocationResponseSchema),
  deleteV1ReceptionLocationsLocationId: oc
    .route({
      method: 'DELETE',
      path: '/v1/reception/locations/{location_id}',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Delete Location',
      description: 'Delete a location.',
      successDescription: 'Successful Response',
    })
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
    .output(v.record(v.string(), v.string())),
  getV1ReceptionAgentInfo: oc
    .route({
      method: 'GET',
      path: '/v1/reception/agent-info',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Get Business Profile',
      description:
        "Get the business profile the receptionists answer from, with the current time in the business's timezone.",
      successDescription: 'Successful Response',
    })
    .output(ReceptionAgentInfoResponseSchema),
  putV1ReceptionAgentInfo: oc
    .route({
      method: 'PUT',
      path: '/v1/reception/agent-info',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Update Business Profile',
      description: 'Update the business profile. Every receptionist is updated to match.',
      successDescription: 'Successful Response',
    })
    .input(ReceptionUpdateAgentInfoRequestSchema)
    .output(ReceptionAgentInfoResponseSchema),
  getV1ReceptionKnowledgeSources: oc
    .route({
      method: 'GET',
      path: '/v1/reception/knowledge-sources',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'List Knowledge Sources',
      description: 'List all knowledge sources for the current workspace',
      successDescription: 'Successful Response',
    })
    .output(v.array(ReceptionKnowledgeSourceSchema)),
  postV1ReceptionKnowledgeSources: oc
    .route({
      method: 'POST',
      path: '/v1/reception/knowledge-sources',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Upload Knowledge Source',
      description: 'Upload a file as a knowledge source',
      successDescription: 'Successful Response',
    })
    .output(ReceptionKnowledgeSourceSchema),
  getV1ReceptionKnowledgeSourcesSourceId: oc
    .route({
      method: 'GET',
      path: '/v1/reception/knowledge-sources/{source_id}',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Get Knowledge Source',
      description: 'Get a specific knowledge source by ID',
      successDescription: 'Successful Response',
    })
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
    .output(ReceptionKnowledgeSourceSchema),
  deleteV1ReceptionKnowledgeSourcesSourceId: oc
    .route({
      method: 'DELETE',
      path: '/v1/reception/knowledge-sources/{source_id}',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Delete Knowledge Source',
      description: 'Delete a knowledge source',
      successDescription: 'Successful Response',
    })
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
    .output(v.record(v.string(), v.string())),
  postV1ReceptionKnowledgeSourcesUrls: oc
    .route({
      method: 'POST',
      path: '/v1/reception/knowledge-sources/urls',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Add Url Source',
      description: 'Add a URL as a knowledge source',
      successDescription: 'Successful Response',
    })
    .input(AddUrlRequestSchema)
    .output(ReceptionKnowledgeSourceSchema),
  getV1ReceptionResellerWorkspaces: oc
    .route({
      method: 'GET',
      path: '/v1/reception/reseller/workspaces',
      tags: ['smb', 'reception'],
      summary: 'List Reseller Workspaces',
      description:
        "List workspaces attributed to the caller's reseller, with cursor-based pagination",
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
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
            v.description('Pagination cursor from previous response'),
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
              '50',
            ),
            v.description('Number of workspaces per page'),
            v.metadata({ default: 50 }),
          ),
        ),
        search: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(100)),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Case-insensitive substring of the business name'),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.optional(ResellerWorkspaceSortSchema, 'newest'),
            v.description('Order of the workspaces, newest first by default'),
          ),
        ),
      }),
    )
    .output(ResellerWorkspacesResponseSchema),
  postV1ReceptionResellerWorkspaces: oc
    .route({
      method: 'POST',
      path: '/v1/reception/reseller/workspaces',
      tags: ['smb', 'reception'],
      summary: 'Create Reseller Workspace',
      description:
        'Create a workspace for one of your customers, optionally with a tier, a phone number and team invites.',
      successDescription: 'Successful Response',
    })
    .input(ReceptionProvisionResellerWorkspaceRequestSchema)
    .output(ProvisionResellerWorkspaceResponseSchema),
  patchV1ReceptionResellerWorkspacesWorkspaceId: oc
    .route({
      method: 'PATCH',
      path: '/v1/reception/reseller/workspaces/{workspace_id}',
      tags: ['smb', 'reception'],
      summary: 'Update Reseller Workspace',
      description: 'Update a customer workspace. Only the fields sent are changed.',
      successDescription: 'Successful Response',
    })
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
    .output(ResellerWorkspaceSummarySchema),
  postV1ReceptionResellerWorkspacesWorkspaceIdCompleteOnboarding: oc
    .route({
      method: 'POST',
      path: '/v1/reception/reseller/workspaces/{workspace_id}/complete-onboarding',
      tags: ['smb', 'reception'],
      summary: 'Complete Reseller Workspace Onboarding',
      description:
        'Finish setting up the workspace: create its receptionist and assistant from the business profile, reusing a receptionist from a setup already started, and connect your phone number, if you supply one. Safe to retry.',
      successDescription: 'Successful Response',
    })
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
    .output(ResellerWorkspaceOnboardingResponseSchema),
  postV1ReceptionResellerWorkspacesWorkspaceIdSubscription: oc
    .route({
      method: 'POST',
      path: '/v1/reception/reseller/workspaces/{workspace_id}/subscription',
      tags: ['smb', 'reception'],
      summary: 'Assign Reseller Tier',
      description: "Subscribe a reseller-attributed workspace to one of the reseller's tiers",
      successDescription: 'Successful Response',
    })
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
          v.optional(v.picklist(['monthly_period', 'annual_period']), 'monthly_period'),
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
    .output(v.record(v.string(), v.string())),
  deleteV1ReceptionResellerWorkspacesWorkspaceIdSubscription: oc
    .route({
      method: 'DELETE',
      path: '/v1/reception/reseller/workspaces/{workspace_id}/subscription',
      tags: ['smb', 'reception'],
      summary: 'Unassign Reseller Tier',
      description:
        "End a reseller-attributed workspace's subscription at the end of the current billing period",
      successDescription: 'Successful Response',
    })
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
    .output(v.record(v.string(), v.string())),
  patchV1ReceptionResellerWorkspacesWorkspaceIdSubscription: oc
    .route({
      method: 'PATCH',
      path: '/v1/reception/reseller/workspaces/{workspace_id}/subscription',
      tags: ['smb', 'reception'],
      summary: 'Change Reseller Tier',
      description:
        "Move a reseller-attributed workspace between the reseller's tiers. Upgrades apply immediately; downgrades and lateral moves take effect at the end of the billing period.",
      successDescription: 'Successful Response',
    })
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
          v.optional(v.picklist(['monthly_period', 'annual_period']), 'monthly_period'),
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
    .output(v.record(v.string(), v.string())),
  postV1ReceptionResellerWorkspacesWorkspaceIdSubscriptionRestore: oc
    .route({
      method: 'POST',
      path: '/v1/reception/reseller/workspaces/{workspace_id}/subscription/restore',
      tags: ['smb', 'reception'],
      summary: 'Restore Reseller Subscription',
      description: 'Undo a pending unassignment so the subscription renews normally',
      successDescription: 'Successful Response',
    })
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
    .output(v.record(v.string(), v.string())),
  postV1ReceptionResellerWorkspacesWorkspaceIdSubscriptionCancelDowngrade: oc
    .route({
      method: 'POST',
      path: '/v1/reception/reseller/workspaces/{workspace_id}/subscription/cancel-downgrade',
      tags: ['smb', 'reception'],
      summary: 'Cancel Reseller Pending Downgrade',
      description: 'Drop a scheduled downgrade, leaving the workspace on its current tier',
      successDescription: 'Successful Response',
    })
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
    .output(v.record(v.string(), v.string())),
  getV1ReceptionResellerTierLadder: oc
    .route({
      method: 'GET',
      path: '/v1/reception/reseller/tier-ladder',
      tags: ['smb', 'reception'],
      summary: 'List Reseller Tiers',
      description:
        'The tiers you can sell, cheapest first. The first is the trial. Retired tiers are left out.',
      successDescription: 'Successful Response',
    })
    .output(v.array(ResellerTierResponseSchema)),
  getV1ReceptionResellerBillingInvoices: oc
    .route({
      method: 'GET',
      path: '/v1/reception/reseller/billing/invoices',
      tags: ['smb', 'reception'],
      summary: 'List Reseller Invoices',
      description:
        "List the invoices charged to the reseller's card, newest first, one per workspace invoice",
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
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
            v.description('Pagination cursor from previous response'),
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
            v.description('Number of invoices per page'),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(ResellerInvoicesResponseSchema),
  getV1ReceptionResellerBillingInvoicesInvoiceId: oc
    .route({
      method: 'GET',
      path: '/v1/reception/reseller/billing/invoices/{invoice_id}',
      tags: ['smb', 'reception'],
      summary: 'Get Reseller Invoice',
      description:
        "Get one invoice charged to the reseller's card, broken down into the workspace invoice's lines",
      successDescription: 'Successful Response',
    })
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
    .output(ResellerInvoiceDetailSchema),
  getV1ReceptionResellerBillingUpcoming: oc
    .route({
      method: 'GET',
      path: '/v1/reception/reseller/billing/upcoming',
      tags: ['smb', 'reception'],
      summary: 'List Reseller Upcoming Payments',
      description:
        "List the next workspace renewals the reseller's card will be charged for, soonest first",
      successDescription: 'Successful Response',
    })
    .output(ResellerUpcomingPaymentsResponseSchema),
  getV1ReceptionTeamMembers: oc
    .route({
      method: 'GET',
      path: '/v1/reception/team/members',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Get Team Members',
      description: "List the workspace's members, suspended members last.",
      successDescription: 'Successful Response',
    })
    .output(v.array(ReceptionTeamMemberResponseSchema)),
  getV1ReceptionTeamInvites: oc
    .route({
      method: 'GET',
      path: '/v1/reception/team/invites',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Get Pending Team Invites',
      description: "List the workspace's pending invites.",
      successDescription: 'Successful Response',
    })
    .output(v.array(ReceptionTeamInviteResponseSchema)),
  postV1ReceptionTeamInvites: oc
    .route({
      method: 'POST',
      path: '/v1/reception/team/invites',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Invite Team Member',
      description:
        "Email an invite to join the workspace. A pending invite takes a seat, so this is refused once members and invites reach the plan's team limit.",
      successDescription: 'Successful Response',
    })
    .input(CreateTeamInviteRequestSchema)
    .output(v.record(v.string(), v.string())),
  deleteV1ReceptionTeamInvites: oc
    .route({
      method: 'DELETE',
      path: '/v1/reception/team/invites',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Cancel Team Invite',
      description: 'Cancel a pending invite, freeing its seat.',
      successDescription: 'Successful Response',
    })
    .input(BodySmbCancelTeamInviteSchema)
    .output(v.record(v.string(), v.string())),
  deleteV1ReceptionTeamMembersUserId: oc
    .route({
      method: 'DELETE',
      path: '/v1/reception/team/members/{user_id}',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Remove Team Member',
      description:
        'Remove a member from the workspace. Their seat goes to a suspended member, if any.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({ user_id: v.pipe(v.string(), v.description('User ID of the member to remove')) }),
    )
    .output(v.record(v.string(), v.string())),
  patchV1ReceptionTeamMembersUserId: oc
    .route({
      method: 'PATCH',
      path: '/v1/reception/team/members/{user_id}',
      tags: ['smb', 'SMB', 'reception'],
      summary: 'Update Team Member Role',
      description: 'Promote a member to admin or demote an admin to member.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        user_id: v.pipe(v.string(), v.description('User ID of the member to update')),
        role: v.pipe(
          v.picklist(['workspace_admin', 'workspace_member']),
          v.description("The member's new role."),
        ),
      }),
    )
    .output(v.record(v.string(), v.string())),
  getDocs: oc
    .route({
      method: 'GET',
      path: '/docs',
      summary: 'Redirect To Mintlify',
      successDescription: 'Successful Response',
    })
    .output(v.any()),
}
