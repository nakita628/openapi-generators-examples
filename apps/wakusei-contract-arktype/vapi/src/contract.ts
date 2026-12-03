import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AnalysisPlanSchema,
  AnalyticsQueryDTOSchema,
  AnalyticsQueryResultSchema,
  AnthropicBedrockModelSchema,
  AnthropicModelSchema,
  AnyscaleModelSchema,
  ApiRequestToolSchema,
  ArtifactPlanSchema,
  AssemblyAITranscriberSchema,
  AssistantMessageSchema,
  AssistantOverridesSchema,
  AssistantSaveResponseSchema,
  AssistantSchema,
  AzureSpeechTranscriberSchema,
  AzureVoiceSchema,
  BackgroundSpeechDenoisingPlanSchema,
  BarInsightSchema,
  BashToolSchema,
  BoardInsightItemSchema,
  BoardLayoutSchema,
  BoardMetricWidgetItemSchema,
  BoardPaginatedResponseSchema,
  BoardSchema,
  ByoPhoneNumberSchema,
  CallBatchResponseSchema,
  CallHookAssistantSpeechInterruptedSchema,
  CallHookCallEndingSchema,
  CallHookCustomerSpeechInterruptedSchema,
  CallHookCustomerSpeechTimeoutSchema,
  CallSchema,
  CampaignContactPaginatedResponseSchema,
  CampaignPaginatedResponseSchema,
  CampaignSchema,
  CampaignSummaryPaginatedResponseSchema,
  CampaignSummarySchema,
  CartesiaTranscriberSchema,
  CartesiaVoiceSchema,
  CerebrasModelSchema,
  ChatEvalAssistantMessageEvaluationSchema,
  ChatEvalAssistantMessageMockSchema,
  ChatEvalSystemMessageMockSchema,
  ChatEvalToolResponseMessageEvaluationSchema,
  ChatEvalToolResponseMessageMockSchema,
  ChatEvalUserMessageMockSchema,
  ChatPaginatedResponseSchema,
  ChatSchema,
  CodeToolSchema,
  ComplianceOverrideSchema,
  CompliancePlanSchema,
  ComputerToolSchema,
  CreateAnthropicBedrockCredentialDTOSchema,
  CreateAnthropicCredentialDTOSchema,
  CreateAnyscaleCredentialDTOSchema,
  CreateApiRequestToolDTOSchema,
  CreateAssemblyAICredentialDTOSchema,
  CreateAssistantDTOSchema,
  CreateAzureCredentialDTOSchema,
  CreateAzureOpenAICredentialDTOSchema,
  CreateBarInsightFromCallTableDTOSchema,
  CreateBashToolDTOSchema,
  CreateBoardDTOSchema,
  CreateByoPhoneNumberDTOSchema,
  CreateByoSipTrunkCredentialDTOSchema,
  CreateCallDTOSchema,
  CreateCampaignDTOSchema,
  CreateCartesiaCredentialDTOSchema,
  CreateCerebrasCredentialDTOSchema,
  CreateChatDTOSchema,
  CreateChatStreamResponseSchema,
  CreateCloudflareCredentialDTOSchema,
  CreateCodeToolDTOSchema,
  CreateComputerToolDTOSchema,
  CreateCustomCredentialDTOSchema,
  CreateCustomLLMCredentialDTOSchema,
  CreateDeepInfraCredentialDTOSchema,
  CreateDeepSeekCredentialDTOSchema,
  CreateDeepgramCredentialDTOSchema,
  CreateDtmfToolDTOSchema,
  CreateElevenLabsCredentialDTOSchema,
  CreateEmailCredentialDTOSchema,
  CreateEndCallToolDTOSchema,
  CreateEvalDTOSchema,
  CreateEvalRunDTOSchema,
  CreateFunctionToolDTOSchema,
  CreateGcpCredentialDTOSchema,
  CreateGladiaCredentialDTOSchema,
  CreateGoHighLevelCalendarAvailabilityToolDTOSchema,
  CreateGoHighLevelCalendarEventCreateToolDTOSchema,
  CreateGoHighLevelContactCreateToolDTOSchema,
  CreateGoHighLevelContactGetToolDTOSchema,
  CreateGoHighLevelCredentialDTOSchema,
  CreateGoHighLevelMCPCredentialDTOSchema,
  CreateGoogleCalendarCheckAvailabilityToolDTOSchema,
  CreateGoogleCalendarCreateEventToolDTOSchema,
  CreateGoogleCalendarOAuth2AuthorizationCredentialDTOSchema,
  CreateGoogleCalendarOAuth2ClientCredentialDTOSchema,
  CreateGoogleCredentialDTOSchema,
  CreateGoogleSheetsOAuth2AuthorizationCredentialDTOSchema,
  CreateGoogleSheetsRowAppendToolDTOSchema,
  CreateGroqCredentialDTOSchema,
  CreateHandoffToolDTOSchema,
  CreateHumeCredentialDTOSchema,
  CreateInflectionAICredentialDTOSchema,
  CreateInworldCredentialDTOSchema,
  CreateKnowledgeBaseV2DTOSchema,
  CreateLangfuseCredentialDTOSchema,
  CreateLineInsightFromCallTableDTOSchema,
  CreateLmntCredentialDTOSchema,
  CreateMakeCredentialDTOSchema,
  CreateMcpToolDTOSchema,
  CreateMicrosoftCredentialDTOSchema,
  CreateMinimaxCredentialDTOSchema,
  CreateMistralCredentialDTOSchema,
  CreateNeuphonicCredentialDTOSchema,
  CreateOpenAICredentialDTOSchema,
  CreateOpenRouterCredentialDTOSchema,
  CreatePerplexityAICredentialDTOSchema,
  CreatePersonalityDTOSchema,
  CreatePieInsightFromCallTableDTOSchema,
  CreatePlayHTCredentialDTOSchema,
  CreateQueryToolDTOSchema,
  CreateReson8CredentialDTOSchema,
  CreateRimeAICredentialDTOSchema,
  CreateRunpodCredentialDTOSchema,
  CreateS3CompatibleCredentialDTOSchema,
  CreateS3CredentialDTOSchema,
  CreateScenarioDTOSchema,
  CreateScorecardDTOSchema,
  CreateSessionDTOSchema,
  CreateSimulationDTOSchema,
  CreateSimulationRunDTOSchema,
  CreateSimulationRunResponseSchema,
  CreateSimulationSuiteDTOSchema,
  CreateSipRequestToolDTOSchema,
  CreateSlackOAuth2AuthorizationCredentialDTOSchema,
  CreateSlackSendMessageToolDTOSchema,
  CreateSlackWebhookCredentialDTOSchema,
  CreateSmallestAICredentialDTOSchema,
  CreateSmsToolDTOSchema,
  CreateSonioxCredentialDTOSchema,
  CreateSpeechmaticsCredentialDTOSchema,
  CreateSquadDTOSchema,
  CreateStructuredOutputDTOSchema,
  CreateSupabaseCredentialDTOSchema,
  CreateTavusCredentialDTOSchema,
  CreateTelnyxPhoneNumberDTOSchema,
  CreateTextEditorToolDTOSchema,
  CreateTextInsightFromCallTableDTOSchema,
  CreateTogetherAICredentialDTOSchema,
  CreateTrafficAllocationDTOSchema,
  CreateTransferCallToolDTOSchema,
  CreateTwilioCredentialDTOSchema,
  CreateTwilioPhoneNumberDTOSchema,
  CreateVapiPhoneNumberDTOSchema,
  CreateVoicemailToolDTOSchema,
  CreateVonageCredentialDTOSchema,
  CreateVonagePhoneNumberDTOSchema,
  CreateWebhookCredentialDTOSchema,
  CreateWellSaidCredentialDTOSchema,
  CreateXAiCredentialDTOSchema,
  CustomLLMModelSchema,
  CustomTranscriberSchema,
  CustomVoiceSchema,
  DeepInfraModelSchema,
  DeepSeekModelSchema,
  DeepgramTranscriberSchema,
  DeepgramVoiceSchema,
  DeleteCallDTOSchema,
  DeveloperMessageSchema,
  DialPlanEntrySchema,
  DtmfToolSchema,
  ElevenLabsTranscriberSchema,
  ElevenLabsVoiceSchema,
  EndCallToolSchema,
  EndedReasonConditionSchema,
  EvalPaginatedResponseSchema,
  EvalRunPaginatedResponseSchema,
  EvalRunSchema,
  EvalSchema,
  EvaluationPlanItemSchema,
  FileSchema,
  FunctionToolSchema,
  GhlToolSchema,
  GladiaTranscriberSchema,
  GoHighLevelCalendarAvailabilityToolSchema,
  GoHighLevelCalendarEventCreateToolSchema,
  GoHighLevelContactCreateToolSchema,
  GoHighLevelContactGetToolSchema,
  GoogleCalendarCheckAvailabilityToolSchema,
  GoogleCalendarCreateEventToolSchema,
  GoogleModelSchema,
  GoogleSheetsRowAppendToolSchema,
  GoogleTranscriberSchema,
  GoogleVoicemailDetectionPlanSchema,
  GroqModelSchema,
  HandoffToolSchema,
  HumeVoiceSchema,
  InflectionAIModelSchema,
  InsightPaginatedResponseSchema,
  InsightRunFormatPlanSchema,
  InsightRunResponseSchema,
  InsightTimeRangeWithStepSchema,
  InworldVoiceSchema,
  JsonSchemaSchema,
  KeypadInputPlanSchema,
  KnowledgeBaseToolSchema,
  KnowledgeBaseV2FileSchema,
  KnowledgeBaseV2Schema,
  KnowledgeBaseV2WithFilesSchema,
  LMNTVoiceSchema,
  LangfuseObservabilityPlanSchema,
  LatencyExpectationSchema,
  LineInsightSchema,
  McpToolSchema,
  MicrosoftVoiceSchema,
  MinCallDurationConditionSchema,
  MinMessagesConditionSchema,
  MinimaxLLMModelSchema,
  MinimaxVoiceSchema,
  MonitorPlanSchema,
  NeuphonicVoiceSchema,
  OpenAIModelSchema,
  OpenAIResponsesRequestSchema,
  OpenAITranscriberSchema,
  OpenAIVoiceSchema,
  OpenAIVoicemailDetectionPlanSchema,
  OpenRouterModelSchema,
  PerplexityAIModelSchema,
  PersonalitySchema,
  PhoneNumberPaginatedResponseSchema,
  PieInsightSchema,
  PlayHTVoiceSchema,
  ProviderResourcePaginatedResponseSchema,
  ProviderResourceSchema,
  QueryToolSchema,
  Reson8TranscriberSchema,
  ResponseCompletedEventSchema,
  ResponseErrorEventSchema,
  ResponseObjectSchema,
  ResponseTextDeltaEventSchema,
  ResponseTextDoneEventSchema,
  RimeAIVoiceSchema,
  ScenarioSchema,
  ScenarioToolMockSchema,
  SchedulePlanSchema,
  ScorecardMetricSchema,
  ScorecardPaginatedResponseSchema,
  ScorecardSchema,
  ServerSchema,
  SesameVoiceSchema,
  SessionCreatedHookSchema,
  SessionPaginatedResponseSchema,
  SessionSchema,
  SimulationConcurrencyResponseSchema,
  SimulationHookCallEndedSchema,
  SimulationHookCallStartedSchema,
  SimulationOnboardingRequirementsCreateDTOSchema,
  SimulationOnboardingRequirementsDraftDTOSchema,
  SimulationOnboardingSuiteCreateDTOSchema,
  SimulationOnboardingSuiteEditDTOSchema,
  SimulationOnboardingSuiteViewDTOSchema,
  SimulationRunItemSchema,
  SimulationRunItemsPaginatedResponseSchema,
  SimulationRunSchema,
  SimulationRunsPaginatedResponseSchema,
  SimulationSchema,
  SimulationSuiteSchema,
  SimulationSuiteTargetAssignmentSchema,
  SimulationSuitesPaginatedResponseSchema,
  SipRequestToolSchema,
  SlackSendMessageToolSchema,
  SmallestAIVoiceSchema,
  SmsToolSchema,
  SonioxTranscriberSchema,
  SpeechmaticsTranscriberSchema,
  SquadMemberDTOSchema,
  SquadSchema,
  StartSpeakingPlanSchema,
  StopSpeakingPlanSchema,
  StructuredOutputPaginatedResponseSchema,
  StructuredOutputRerunResponseSchema,
  StructuredOutputRunDTOSchema,
  StructuredOutputRunPreviewResponseSchema,
  StructuredOutputRunResultSchema,
  StructuredOutputSchema,
  SystemMessageSchema,
  TalkscriberTranscriberSchema,
  TelnyxPhoneNumberSchema,
  TextEditorToolSchema,
  TextInsightSchema,
  TogetherAIModelSchema,
  ToolMessageSchema,
  TrafficAllocationLatestResponseDTOSchema,
  TrafficAllocationPaginatedResponseSchema,
  TrafficAllocationSchema,
  TrafficTabMetricsDTOSchema,
  TranscriptReplaySchema,
  TransferCallToolSchema,
  TransientAssistantDTOSchema,
  TransportConfigurationTwilioSchema,
  TwilioPhoneNumberSchema,
  TwilioVoicemailDetectionPlanSchema,
  UserMessageSchema,
  VapiModelSchema,
  VapiPhoneNumberSchema,
  VapiTranscriberSchema,
  VapiVoiceSchema,
  VapiVoicemailDetectionPlanSchema,
  VoicemailToolSchema,
  VonagePhoneNumberSchema,
  WellSaidVoiceSchema,
  WorkflowAnthropicBedrockModelSchema,
  WorkflowAnthropicModelSchema,
  WorkflowCustomModelSchema,
  WorkflowGoogleModelSchema,
  WorkflowOpenAIModelSchema,
  XaiModelSchema,
  XaiTranscriberSchema,
  XaiVoiceSchema,
} from './components'

export const contract = {
  getAssistant: oc
    .route({ method: 'GET', path: '/assistant', tags: ['Assistants'], summary: 'List Assistants' })
    .input(
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 1000'),
        'createdAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(AssistantSchema).array()),
  postAssistant: oc
    .route({
      method: 'POST',
      path: '/assistant',
      tags: ['Assistants'],
      summary: 'Create Assistant',
      successStatus: 201,
    })
    .input(CreateAssistantDTOSchema)
    .output(AssistantSaveResponseSchema),
  getAssistantId: oc
    .route({
      method: 'GET',
      path: '/assistant/{id}',
      tags: ['Assistants'],
      summary: 'Get Assistant',
    })
    .input(type({ id: type('string.uuid') }))
    .output(AssistantSchema),
  deleteAssistantId: oc
    .route({
      method: 'DELETE',
      path: '/assistant/{id}',
      tags: ['Assistants'],
      summary: 'Delete Assistant',
    })
    .input(type({ id: type('string.uuid') }))
    .output(AssistantSchema),
  patchAssistantId: oc
    .route({
      method: 'PATCH',
      path: '/assistant/{id}',
      tags: ['Assistants'],
      summary: 'Update Assistant',
    })
    .input(
      type({
        id: type('string.uuid'),
        'transcriber?': type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(AssemblyAITranscriberSchema).or(
                                    AzureSpeechTranscriberSchema,
                                  ),
                                ).or(CustomTranscriberSchema),
                              ).or(DeepgramTranscriberSchema),
                            ).or(ElevenLabsTranscriberSchema),
                          ).or(GladiaTranscriberSchema),
                        ).or(GoogleTranscriberSchema),
                      ).or(SpeechmaticsTranscriberSchema),
                    ).or(TalkscriberTranscriberSchema),
                  ).or(OpenAITranscriberSchema),
                ).or(CartesiaTranscriberSchema),
              ).or(SonioxTranscriberSchema),
            ).or(XaiTranscriberSchema),
          ).or(Reson8TranscriberSchema),
        )
          .or(VapiTranscriberSchema)
          .describe("These are the options for the assistant's transcriber."),
        'model?': type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(AnthropicModelSchema).or(AnthropicBedrockModelSchema),
                                    ).or(AnyscaleModelSchema),
                                  ).or(CerebrasModelSchema),
                                ).or(CustomLLMModelSchema),
                              ).or(DeepInfraModelSchema),
                            ).or(DeepSeekModelSchema),
                          ).or(GoogleModelSchema),
                        ).or(GroqModelSchema),
                      ).or(InflectionAIModelSchema),
                    ).or(MinimaxLLMModelSchema),
                  ).or(OpenAIModelSchema),
                ).or(OpenRouterModelSchema),
              ).or(PerplexityAIModelSchema),
            ).or(TogetherAIModelSchema),
          ).or(XaiModelSchema),
        )
          .or(VapiModelSchema)
          .describe("These are the options for the assistant's LLM."),
        'voice?': type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(type(AzureVoiceSchema).or(CartesiaVoiceSchema)).or(
                                          CustomVoiceSchema,
                                        ),
                                      ).or(DeepgramVoiceSchema),
                                    ).or(ElevenLabsVoiceSchema),
                                  ).or(HumeVoiceSchema),
                                ).or(LMNTVoiceSchema),
                              ).or(NeuphonicVoiceSchema),
                            ).or(OpenAIVoiceSchema),
                          ).or(PlayHTVoiceSchema),
                        ).or(WellSaidVoiceSchema),
                      ).or(RimeAIVoiceSchema),
                    ).or(SmallestAIVoiceSchema),
                  ).or(VapiVoiceSchema),
                ).or(SesameVoiceSchema),
              ).or(InworldVoiceSchema),
            ).or(MinimaxVoiceSchema),
          ).or(XaiVoiceSchema),
        )
          .or(MicrosoftVoiceSchema)
          .describe("These are the options for the assistant's voice."),
        'firstMessage?': type('string').describe(
          'This is the first message that the assistant will say. This can also be a URL to a containerized audio file (mp3, wav, etc.).\n\nIf unspecified, assistant will wait for user to speak and use the model to respond once they speak.',
        ),
        'firstMessageInterruptionsEnabled?': type('boolean'),
        'firstMessageMode?': type(
          "'assistant-speaks-first' | 'assistant-speaks-first-with-model-generated-message' | 'assistant-waits-for-user'",
        ).describe(
          "This is the mode for the first message. Default is 'assistant-speaks-first'.\n\nUse:\n- 'assistant-speaks-first' to have the assistant speak first.\n- 'assistant-waits-for-user' to have the assistant wait for the user to speak first.\n- 'assistant-speaks-first-with-model-generated-message' to have the assistant speak first with a message generated by the model based on the conversation state. (`assistant.model.messages` at call start, `call.messages` at squad transfer points).\n\n@default 'assistant-speaks-first'",
        ),
        'voicemailDetection?': type(
          type(
            type(type("'off'").or(GoogleVoicemailDetectionPlanSchema)).or(
              OpenAIVoicemailDetectionPlanSchema,
            ),
          ).or(TwilioVoicemailDetectionPlanSchema),
        )
          .or(VapiVoicemailDetectionPlanSchema)
          .describe(
            'These are the settings to configure or disable voicemail detection. Alternatively, voicemail detection can be configured using the model.tools=[VoicemailTool].\nBy default, voicemail detection is disabled.',
          ),
        'clientMessages?': type
          .enumerated(
            'conversation-update',
            'assistant.speechStarted',
            'function-call',
            'function-call-result',
            'hang',
            'language-changed',
            'metadata',
            'model-output',
            'speech-update',
            'status-update',
            'transcript',
            'tool-calls',
            'tool-calls-result',
            'tool.completed',
            'transfer-update',
            'user-interrupted',
            'voice-input',
            'workflow.node.started',
            'assistant.started',
            'guardrail-event',
          )
          .describe(
            'These are the messages that will be sent to your Client SDKs. Default is conversation-update,function-call,hang,model-output,speech-update,status-update,transfer-update,transcript,tool-calls,user-interrupted,voice-input,workflow.node.started,assistant.started. You can check the shape of the messages in ClientMessage schema.',
          ),
        'serverMessages?': type
          .enumerated(
            'assistant.started',
            'assistant.speechStarted',
            'conversation-update',
            'end-of-call-report',
            'function-call',
            'hang',
            'language-changed',
            'language-change-detected',
            'model-output',
            'phone-call-control',
            'speech-update',
            'status-update',
            'transcript',
            'transcript[transcriptType="final"]',
            'tool-calls',
            'transfer-destination-request',
            'handoff-destination-request',
            'transfer-update',
            'user-interrupted',
            'voice-input',
            'chat.created',
            'chat.deleted',
            'session.created',
            'session.updated',
            'session.deleted',
            'call.deleted',
            'call.delete.failed',
            'call.artifact.upload',
          )
          .describe(
            'These are the messages that will be sent to your Server URL. Default is conversation-update,end-of-call-report,function-call,hang,speech-update,status-update,tool-calls,transfer-destination-request,handoff-destination-request,user-interrupted,assistant.started. You can check the shape of the messages in ServerMessage schema.',
          ),
        'maxDurationSeconds?': type('number >= 10 & number <= 43200').describe(
          'This is the maximum number of seconds that the call will last. When the call reaches this duration, it will be ended.\n\n@default 600 (10 minutes)',
        ),
        'backgroundSound?': type(
          "'off' | 'office' | 'white-noise' | 'city' | 'crowd' | 'farm' | string.url",
        ).describe(
          "This is the background sound in the call. Default for phone calls is 'office' and default for web calls is 'off'.\nBundled sounds: 'office', 'white-noise', 'city', 'crowd' and 'farm'. GPT Live assistants don't play 'office'.\nYou can also provide a custom sound by providing a URL to an audio file.",
        ),
        'modelOutputInMessagesEnabled?': type('boolean').describe(
          "This determines whether the model's output is used in conversation history rather than the transcription of assistant's speech.\n\n@default false",
        ),
        'transportConfigurations?': type(TransportConfigurationTwilioSchema)
          .array()
          .describe(
            "These are the configurations to be passed to the transport providers of assistant's calls, like Twilio. You can store multiple configurations for different transport providers. For a call, only the configuration matching the call transport provider is used.",
          ),
        'observabilityPlan?': LangfuseObservabilityPlanSchema.describe(
          "This is the plan for observability of assistant's calls.\n\nCurrently, only Langfuse is supported.",
        ),
        'credentials?': type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(
                                                              type(
                                                                type(
                                                                  type(
                                                                    type(
                                                                      type(
                                                                        type(
                                                                          type(
                                                                            type(
                                                                              type(
                                                                                type(
                                                                                  type(
                                                                                    type(
                                                                                      type(
                                                                                        type(
                                                                                          type(
                                                                                            type(
                                                                                              type(
                                                                                                type(
                                                                                                  type(
                                                                                                    type(
                                                                                                      type(
                                                                                                        type(
                                                                                                          type(
                                                                                                            type(
                                                                                                              type(
                                                                                                                type(
                                                                                                                  type(
                                                                                                                    type(
                                                                                                                      type(
                                                                                                                        type(
                                                                                                                          type(
                                                                                                                            type(
                                                                                                                              CreateAnthropicCredentialDTOSchema,
                                                                                                                            ).and(
                                                                                                                              {
                                                                                                                                provider:
                                                                                                                                  "'anthropic'",
                                                                                                                              },
                                                                                                                            ),
                                                                                                                          ).or(
                                                                                                                            type(
                                                                                                                              CreateAnthropicBedrockCredentialDTOSchema,
                                                                                                                            ).and(
                                                                                                                              {
                                                                                                                                provider:
                                                                                                                                  "'anthropic-bedrock'",
                                                                                                                              },
                                                                                                                            ),
                                                                                                                          ),
                                                                                                                        ).or(
                                                                                                                          type(
                                                                                                                            CreateAnyscaleCredentialDTOSchema,
                                                                                                                          ).and(
                                                                                                                            {
                                                                                                                              provider:
                                                                                                                                "'anyscale'",
                                                                                                                            },
                                                                                                                          ),
                                                                                                                        ),
                                                                                                                      ).or(
                                                                                                                        type(
                                                                                                                          CreateAssemblyAICredentialDTOSchema,
                                                                                                                        ).and(
                                                                                                                          {
                                                                                                                            provider:
                                                                                                                              "'assembly-ai'",
                                                                                                                          },
                                                                                                                        ),
                                                                                                                      ),
                                                                                                                    ).or(
                                                                                                                      type(
                                                                                                                        CreateAzureCredentialDTOSchema,
                                                                                                                      ).and(
                                                                                                                        {
                                                                                                                          provider:
                                                                                                                            "'azure'",
                                                                                                                        },
                                                                                                                      ),
                                                                                                                    ),
                                                                                                                  ).or(
                                                                                                                    type(
                                                                                                                      CreateAzureOpenAICredentialDTOSchema,
                                                                                                                    ).and(
                                                                                                                      {
                                                                                                                        provider:
                                                                                                                          "'azure-openai'",
                                                                                                                      },
                                                                                                                    ),
                                                                                                                  ),
                                                                                                                ).or(
                                                                                                                  type(
                                                                                                                    CreateByoSipTrunkCredentialDTOSchema,
                                                                                                                  ).and(
                                                                                                                    {
                                                                                                                      provider:
                                                                                                                        "'byo-sip-trunk'",
                                                                                                                    },
                                                                                                                  ),
                                                                                                                ),
                                                                                                              ).or(
                                                                                                                type(
                                                                                                                  CreateCartesiaCredentialDTOSchema,
                                                                                                                ).and(
                                                                                                                  {
                                                                                                                    provider:
                                                                                                                      "'cartesia'",
                                                                                                                  },
                                                                                                                ),
                                                                                                              ),
                                                                                                            ).or(
                                                                                                              type(
                                                                                                                CreateCerebrasCredentialDTOSchema,
                                                                                                              ).and(
                                                                                                                {
                                                                                                                  provider:
                                                                                                                    "'cerebras'",
                                                                                                                },
                                                                                                              ),
                                                                                                            ),
                                                                                                          ).or(
                                                                                                            type(
                                                                                                              CreateCloudflareCredentialDTOSchema,
                                                                                                            ).and(
                                                                                                              {
                                                                                                                provider:
                                                                                                                  "'cloudflare'",
                                                                                                              },
                                                                                                            ),
                                                                                                          ),
                                                                                                        ).or(
                                                                                                          type(
                                                                                                            CreateCustomLLMCredentialDTOSchema,
                                                                                                          ).and(
                                                                                                            {
                                                                                                              provider:
                                                                                                                "'custom-llm'",
                                                                                                            },
                                                                                                          ),
                                                                                                        ),
                                                                                                      ).or(
                                                                                                        type(
                                                                                                          CreateDeepgramCredentialDTOSchema,
                                                                                                        ).and(
                                                                                                          {
                                                                                                            provider:
                                                                                                              "'deepgram'",
                                                                                                          },
                                                                                                        ),
                                                                                                      ),
                                                                                                    ).or(
                                                                                                      type(
                                                                                                        CreateDeepInfraCredentialDTOSchema,
                                                                                                      ).and(
                                                                                                        {
                                                                                                          provider:
                                                                                                            "'deepinfra'",
                                                                                                        },
                                                                                                      ),
                                                                                                    ),
                                                                                                  ).or(
                                                                                                    type(
                                                                                                      CreateDeepSeekCredentialDTOSchema,
                                                                                                    ).and(
                                                                                                      {
                                                                                                        provider:
                                                                                                          "'deep-seek'",
                                                                                                      },
                                                                                                    ),
                                                                                                  ),
                                                                                                ).or(
                                                                                                  type(
                                                                                                    CreateElevenLabsCredentialDTOSchema,
                                                                                                  ).and(
                                                                                                    {
                                                                                                      provider:
                                                                                                        "'11labs'",
                                                                                                    },
                                                                                                  ),
                                                                                                ),
                                                                                              ).or(
                                                                                                type(
                                                                                                  CreateGcpCredentialDTOSchema,
                                                                                                ).and(
                                                                                                  {
                                                                                                    provider:
                                                                                                      "'gcp'",
                                                                                                  },
                                                                                                ),
                                                                                              ),
                                                                                            ).or(
                                                                                              type(
                                                                                                CreateGladiaCredentialDTOSchema,
                                                                                              ).and(
                                                                                                {
                                                                                                  provider:
                                                                                                    "'gladia'",
                                                                                                },
                                                                                              ),
                                                                                            ),
                                                                                          ).or(
                                                                                            type(
                                                                                              CreateGoHighLevelCredentialDTOSchema,
                                                                                            ).and({
                                                                                              provider:
                                                                                                "'gohighlevel'",
                                                                                            }),
                                                                                          ),
                                                                                        ).or(
                                                                                          type(
                                                                                            CreateGoogleCredentialDTOSchema,
                                                                                          ).and({
                                                                                            provider:
                                                                                              "'google'",
                                                                                          }),
                                                                                        ),
                                                                                      ).or(
                                                                                        type(
                                                                                          CreateGroqCredentialDTOSchema,
                                                                                        ).and({
                                                                                          provider:
                                                                                            "'groq'",
                                                                                        }),
                                                                                      ),
                                                                                    ).or(
                                                                                      type(
                                                                                        CreateHumeCredentialDTOSchema,
                                                                                      ).and({
                                                                                        provider:
                                                                                          "'hume'",
                                                                                      }),
                                                                                    ),
                                                                                  ).or(
                                                                                    type(
                                                                                      CreateInflectionAICredentialDTOSchema,
                                                                                    ).and({
                                                                                      provider:
                                                                                        "'inflection-ai'",
                                                                                    }),
                                                                                  ),
                                                                                ).or(
                                                                                  type(
                                                                                    CreateLangfuseCredentialDTOSchema,
                                                                                  ).and({
                                                                                    provider:
                                                                                      "'langfuse'",
                                                                                  }),
                                                                                ),
                                                                              ).or(
                                                                                type(
                                                                                  CreateLmntCredentialDTOSchema,
                                                                                ).and({
                                                                                  provider:
                                                                                    "'lmnt'",
                                                                                }),
                                                                              ),
                                                                            ).or(
                                                                              type(
                                                                                CreateMakeCredentialDTOSchema,
                                                                              ).and({
                                                                                provider: "'make'",
                                                                              }),
                                                                            ),
                                                                          ).or(
                                                                            type(
                                                                              CreateMistralCredentialDTOSchema,
                                                                            ).and({
                                                                              provider: "'mistral'",
                                                                            }),
                                                                          ),
                                                                        ).or(
                                                                          type(
                                                                            CreateNeuphonicCredentialDTOSchema,
                                                                          ).and({
                                                                            provider: "'neuphonic'",
                                                                          }),
                                                                        ),
                                                                      ).or(
                                                                        type(
                                                                          CreateOpenAICredentialDTOSchema,
                                                                        ).and({
                                                                          provider: "'openai'",
                                                                        }),
                                                                      ),
                                                                    ).or(
                                                                      type(
                                                                        CreateOpenRouterCredentialDTOSchema,
                                                                      ).and({
                                                                        provider: "'openrouter'",
                                                                      }),
                                                                    ),
                                                                  ).or(
                                                                    type(
                                                                      CreatePerplexityAICredentialDTOSchema,
                                                                    ).and({
                                                                      provider: "'perplexity-ai'",
                                                                    }),
                                                                  ),
                                                                ).or(
                                                                  type(
                                                                    CreatePlayHTCredentialDTOSchema,
                                                                  ).and({ provider: "'playht'" }),
                                                                ),
                                                              ).or(
                                                                type(
                                                                  CreateRimeAICredentialDTOSchema,
                                                                ).and({ provider: "'rime-ai'" }),
                                                              ),
                                                            ).or(
                                                              type(
                                                                CreateRunpodCredentialDTOSchema,
                                                              ).and({ provider: "'runpod'" }),
                                                            ),
                                                          ).or(
                                                            type(CreateS3CredentialDTOSchema).and({
                                                              provider: "'s3'",
                                                            }),
                                                          ),
                                                        ).or(
                                                          type(
                                                            CreateS3CompatibleCredentialDTOSchema,
                                                          ).and({ provider: "'s3-compatible'" }),
                                                        ),
                                                      ).or(
                                                        type(
                                                          CreateSmallestAICredentialDTOSchema,
                                                        ).and({ provider: "'smallest-ai'" }),
                                                      ),
                                                    ).or(
                                                      type(
                                                        CreateSpeechmaticsCredentialDTOSchema,
                                                      ).and({ provider: "'speechmatics'" }),
                                                    ),
                                                  ).or(
                                                    type(CreateSonioxCredentialDTOSchema).and({
                                                      provider: "'soniox'",
                                                    }),
                                                  ),
                                                ).or(
                                                  type(CreateReson8CredentialDTOSchema).and({
                                                    provider: "'reson8'",
                                                  }),
                                                ),
                                              ).or(
                                                type(CreateSupabaseCredentialDTOSchema).and({
                                                  provider: "'supabase'",
                                                }),
                                              ),
                                            ).or(
                                              type(CreateTavusCredentialDTOSchema).and({
                                                provider: "'tavus'",
                                              }),
                                            ),
                                          ).or(
                                            type(CreateTogetherAICredentialDTOSchema).and({
                                              provider: "'together-ai'",
                                            }),
                                          ),
                                        ).or(
                                          type(CreateTwilioCredentialDTOSchema).and({
                                            provider: "'twilio'",
                                          }),
                                        ),
                                      ).or(
                                        type(CreateVonageCredentialDTOSchema).and({
                                          provider: "'vonage'",
                                        }),
                                      ),
                                    ).or(
                                      type(CreateWebhookCredentialDTOSchema).and({
                                        provider: "'webhook'",
                                      }),
                                    ),
                                  ).or(
                                    type(CreateCustomCredentialDTOSchema).and({
                                      provider: "'custom-credential'",
                                    }),
                                  ),
                                ).or(type(CreateXAiCredentialDTOSchema).and({ provider: "'xai'" })),
                              ).or(
                                type(CreateMicrosoftCredentialDTOSchema).and({
                                  provider: "'microsoft'",
                                }),
                              ),
                            ).or(
                              type(CreateGoogleCalendarOAuth2ClientCredentialDTOSchema).and({
                                provider: "'google.calendar.oauth2-client'",
                              }),
                            ),
                          ).or(
                            type(CreateGoogleCalendarOAuth2AuthorizationCredentialDTOSchema).and({
                              provider: "'google.calendar.oauth2-authorization'",
                            }),
                          ),
                        ).or(
                          type(CreateGoogleSheetsOAuth2AuthorizationCredentialDTOSchema).and({
                            provider: "'google.sheets.oauth2-authorization'",
                          }),
                        ),
                      ).or(
                        type(CreateSlackOAuth2AuthorizationCredentialDTOSchema).and({
                          provider: "'slack.oauth2-authorization'",
                        }),
                      ),
                    ).or(
                      type(CreateGoHighLevelMCPCredentialDTOSchema).and({
                        provider: "'ghl.oauth2-authorization'",
                      }),
                    ),
                  ).or(type(CreateInworldCredentialDTOSchema).and({ provider: "'inworld'" })),
                ).or(type(CreateMinimaxCredentialDTOSchema).and({ provider: "'minimax'" })),
              ).or(type(CreateWellSaidCredentialDTOSchema).and({ provider: "'wellsaid'" })),
            ).or(type(CreateEmailCredentialDTOSchema).and({ provider: "'email'" })),
          ).or(type(CreateSlackWebhookCredentialDTOSchema).and({ provider: "'slack-webhook'" })),
        )
          .array()
          .describe(
            'These are dynamic credentials that will be used for the assistant calls. By default, all the credentials are available for use in the call but you can supplement an additional credentials using this. Dynamic credentials override existing credentials.',
          ),
        'hooks?': type(
          type(
            type(
              type(type(CallHookCallEndingSchema).or(CallHookAssistantSpeechInterruptedSchema)).or(
                CallHookCustomerSpeechInterruptedSchema,
              ),
            ).or(CallHookCustomerSpeechTimeoutSchema),
          ).or(SessionCreatedHookSchema),
        )
          .array()
          .describe('This is a set of actions that will be performed on certain events.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
          .describe(
            'This is the name of the assistant.\n\nThis is required when you want to transfer between assistants in a call.',
          ),
        'voicemailMessage?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'This is the message that the assistant will say if the call is forwarded to voicemail.\n\nIf unspecified, it will hang up.',
          ),
        'endCallMessage?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'This is the message that the assistant will say if it ends the call.\n\nIf unspecified, it will hang up without saying anything.',
          ),
        'endCallPhrases?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
            .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
        )
          .array()
          .describe(
            'This list contains phrases that, if spoken by the assistant, will trigger the call to be hung up. Case insensitive.',
          ),
        'compliancePlan?': CompliancePlanSchema,
        'metadata?': type({}).describe('This is for metadata you want to store on the assistant.'),
        'backgroundSpeechDenoisingPlan?': BackgroundSpeechDenoisingPlanSchema.describe(
          'This enables filtering of noise and background speech while the user is talking.\n\nFeatures:\n- Smart denoising using Krisp\n- Fourier denoising\n\nSmart denoising can be combined with or used independently of Fourier denoising.\n\nOrder of precedence:\n- Smart denoising\n- Fourier denoising',
        ),
        'analysisPlan?': AnalysisPlanSchema.describe(
          "This is the plan for analysis of assistant's calls. Stored in `call.analysis`.",
        ),
        'artifactPlan?': ArtifactPlanSchema.describe(
          "This is the plan for artifacts generated during assistant's calls. Stored in `call.artifact`.",
        ),
        'startSpeakingPlan?': StartSpeakingPlanSchema.describe(
          "This is the plan for when the assistant should start talking.\n\nYou should configure this if you're running into these issues:\n- The assistant is too slow to start talking after the customer is done speaking.\n- The assistant is too fast to start talking after the customer is done speaking.\n- The assistant is so fast that it's actually interrupting the customer.",
        ),
        'stopSpeakingPlan?': StopSpeakingPlanSchema.describe(
          "This is the plan for when assistant should stop talking on customer interruption.\n\nYou should configure this if you're running into these issues:\n- The assistant is too slow to recognize customer's interruption.\n- The assistant is too fast to recognize customer's interruption.\n- The assistant is getting interrupted by phrases that are just acknowledgments.\n- The assistant is getting interrupted by background noises.\n- The assistant is not properly stopping -- it starts talking right after getting interrupted.",
        ),
        'monitorPlan?': MonitorPlanSchema.describe(
          "This is the plan for real-time monitoring of the assistant's calls.\n\nUsage:\n- To enable live listening of the assistant's calls, set `monitorPlan.listenEnabled` to `true`.\n- To enable live control of the assistant's calls, set `monitorPlan.controlEnabled` to `true`.\n- To attach monitors to the assistant, set `monitorPlan.monitorIds` to the set of monitor ids.",
        ),
        'credentialIds?': type('string[]').describe(
          'These are the credentials that will be used for the assistant calls. By default, all the credentials are available for use in the call but you can provide a subset using this.',
        ),
        'server?': ServerSchema.describe(
          'This is where Vapi will send webhooks. You can find all webhooks available along with their shape in ServerMessage schema.\n\nThe order of precedence is:\n\n1. assistant.server.url\n2. phoneNumber.serverUrl\n3. org.serverUrl',
        ),
        'keypadInputPlan?': KeypadInputPlanSchema,
      }),
    )
    .output(AssistantSaveResponseSchema),
  getSquad: oc
    .route({ method: 'GET', path: '/squad', tags: ['Squads'], summary: 'List Squads' })
    .input(
      type({
        'idAny?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 1000'),
        'createdAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(SquadSchema).array()),
  postSquad: oc
    .route({
      method: 'POST',
      path: '/squad',
      tags: ['Squads'],
      summary: 'Create Squad',
      successStatus: 201,
    })
    .input(CreateSquadDTOSchema)
    .output(SquadSchema),
  getSquadId: oc
    .route({ method: 'GET', path: '/squad/{id}', tags: ['Squads'], summary: 'Get Squad' })
    .input(type({ id: type('string.uuid') }))
    .output(SquadSchema),
  deleteSquadId: oc
    .route({ method: 'DELETE', path: '/squad/{id}', tags: ['Squads'], summary: 'Delete Squad' })
    .input(type({ id: type('string.uuid') }))
    .output(SquadSchema),
  patchSquadId: oc
    .route({ method: 'PATCH', path: '/squad/{id}', tags: ['Squads'], summary: 'Update Squad' })
    .input(
      type({
        id: type('string.uuid'),
        'name?': type('string').describe('This is the name of the squad.'),
        members: type(SquadMemberDTOSchema)
          .array()
          .describe(
            'This is the list of assistants that make up the squad.\n\nThe call will start with the first assistant in the list.',
          ),
        'membersOverrides?': AssistantOverridesSchema.describe(
          "This can be used to override all the assistants' settings and provide values for their template variables.\n\nBoth `membersOverrides` and `members[n].assistantOverrides` can be used together. First, `members[n].assistantOverrides` is applied. Then, `membersOverrides` is applied as a global override.",
        ),
      }),
    )
    .output(SquadSchema),
  getCall: oc
    .route({ method: 'GET', path: '/call', tags: ['Calls'], summary: 'List Calls' })
    .input(
      type({
        'id?': type('string'),
        'assistantId?': type('string'),
        'phoneNumberId?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 1000'),
        'createdAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(CallSchema).array()),
  postCall: oc
    .route({
      method: 'POST',
      path: '/call',
      tags: ['Calls'],
      summary: 'Create Call',
      successStatus: 201,
    })
    .input(CreateCallDTOSchema)
    .output(type(CallSchema).or(CallBatchResponseSchema)),
  getCallId: oc
    .route({ method: 'GET', path: '/call/{id}', tags: ['Calls'], summary: 'Get Call' })
    .input(type({ id: type('string.uuid') }))
    .output(CallSchema),
  deleteCallId: oc
    .route({ method: 'DELETE', path: '/call/{id}', tags: ['Calls'], summary: 'Delete Call' })
    .input(DeleteCallDTOSchema)
    .output(CallSchema),
  patchCallId: oc
    .route({ method: 'PATCH', path: '/call/{id}', tags: ['Calls'], summary: 'Update Call' })
    .input(
      type({
        id: type('string.uuid'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
          .describe('This is the name of the call. This is just for your own reference.'),
      }),
    )
    .output(CallSchema),
  getCallIdMonoRecording: oc
    .route({
      method: 'GET',
      path: '/call/{id}/mono-recording',
      tags: ['Calls'],
      summary: 'Download Call Mono Recording',
    })
    .input(type({ id: type('string.uuid') })),
  getCallIdStereoRecording: oc
    .route({
      method: 'GET',
      path: '/call/{id}/stereo-recording',
      tags: ['Calls'],
      summary: 'Download Call Stereo Recording',
    })
    .input(type({ id: type('string.uuid') })),
  getCallIdVideoRecording: oc
    .route({
      method: 'GET',
      path: '/call/{id}/video-recording',
      tags: ['Calls'],
      summary: 'Download Call Video Recording',
    })
    .input(type({ id: type('string.uuid') })),
  getCallIdCustomerRecording: oc
    .route({
      method: 'GET',
      path: '/call/{id}/customer-recording',
      tags: ['Calls'],
      summary: 'Download Call Customer Recording',
    })
    .input(type({ id: type('string.uuid') })),
  getCallIdAssistantRecording: oc
    .route({
      method: 'GET',
      path: '/call/{id}/assistant-recording',
      tags: ['Calls'],
      summary: 'Download Call Assistant Recording',
    })
    .input(type({ id: type('string.uuid') })),
  getCallIdPcap: oc
    .route({
      method: 'GET',
      path: '/call/{id}/pcap',
      tags: ['Calls'],
      summary: 'Download Call Packet Capture (pcap)',
    })
    .input(type({ id: type('string.uuid') })),
  getCallIdCallLogs: oc
    .route({
      method: 'GET',
      path: '/call/{id}/call-logs',
      tags: ['Calls'],
      summary: 'Download Call Logs',
    })
    .input(type({ id: type('string.uuid') })),
  getChat: oc
    .route({ method: 'GET', path: '/chat', tags: ['Chats'], summary: 'List Chats' })
    .input(
      type({
        'id?': type('string'),
        'assistantId?': type('string'),
        'assistantIdAny?': type('string'),
        'squadId?': type('string'),
        'sessionId?': type('string'),
        'previousChatId?': type('string'),
        'idAny?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'sortOrder?': type("'ASC' | 'DESC'"),
        'sortBy?': type("'createdAt' | 'duration' | 'cost'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 1000'),
        'createdAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(ChatPaginatedResponseSchema),
  postChat: oc
    .route({
      method: 'POST',
      path: '/chat',
      tags: ['Chats'],
      summary: 'Create Chat',
      description:
        'Creates a new chat with optional SMS delivery via transport field. Requires at least one of: assistantId/assistant, sessionId, or previousChatId. Note: sessionId and previousChatId are mutually exclusive. Transport field enables SMS delivery with two modes: (1) New conversation - provide transport.phoneNumberId and transport.customer to create a new session, (2) Existing conversation - provide sessionId to use existing session data. Cannot specify both sessionId and transport fields together. The transport.useLLMGeneratedMessageForOutbound flag controls whether input is processed by LLM (true, default) or forwarded directly as SMS (false).',
      successDescription: 'Chat response - either non-streaming chat or streaming',
    })
    .input(CreateChatDTOSchema)
    .output(type(ChatSchema).or(CreateChatStreamResponseSchema)),
  getChatId: oc
    .route({ method: 'GET', path: '/chat/{id}', tags: ['Chats'], summary: 'Get Chat' })
    .input(type({ id: type('string') }))
    .output(ChatSchema),
  deleteChatId: oc
    .route({ method: 'DELETE', path: '/chat/{id}', tags: ['Chats'], summary: 'Delete Chat' })
    .input(type({ id: type('string') }))
    .output(ChatSchema),
  postChatResponses: oc
    .route({
      method: 'POST',
      path: '/chat/responses',
      tags: ['Chats'],
      summary: 'Create Chat (OpenAI Compatible)',
      successDescription: 'OpenAI Responses API format - either non-streaming or streaming',
    })
    .input(OpenAIResponsesRequestSchema)
    .output(
      type(
        type(
          type(type(ResponseObjectSchema).or(ResponseTextDeltaEventSchema)).or(
            ResponseTextDoneEventSchema,
          ),
        ).or(ResponseCompletedEventSchema),
      ).or(ResponseErrorEventSchema),
    ),
  getCampaign: oc
    .route({ method: 'GET', path: '/campaign', tags: ['Campaigns'], summary: 'List Campaigns' })
    .input(
      type({
        'id?': type('string'),
        'status?': type("'scheduled' | 'in-progress' | 'ended' | 'cancelled' | 'archived'"),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'sortOrder?': type("'ASC' | 'DESC'"),
        'sortBy?': type("'createdAt' | 'duration' | 'cost'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 1000'),
        'createdAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(CampaignPaginatedResponseSchema),
  postCampaign: oc
    .route({
      method: 'POST',
      path: '/campaign',
      tags: ['Campaigns'],
      summary: 'Create Campaign',
      successStatus: 201,
    })
    .input(CreateCampaignDTOSchema)
    .output(CampaignSchema),
  getV2Campaign: oc
    .route({
      method: 'GET',
      path: '/v2/campaign',
      tags: ['Campaigns'],
      summary: 'List Campaigns V2',
    })
    .input(
      type({
        'id?': type('string'),
        'status?': type("'scheduled' | 'in-progress' | 'ended' | 'cancelled' | 'archived'"),
        'includeCounters?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'sortOrder?': type("'ASC' | 'DESC'"),
        'sortBy?': type("'createdAt' | 'duration' | 'cost'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 1000'),
        'createdAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(CampaignSummaryPaginatedResponseSchema),
  postV2Campaign: oc
    .route({
      method: 'POST',
      path: '/v2/campaign',
      tags: ['Campaigns'],
      summary: 'Create Campaign V2',
      successStatus: 201,
    })
    .input(CreateCampaignDTOSchema)
    .output(CampaignSchema),
  getV2CampaignId: oc
    .route({
      method: 'GET',
      path: '/v2/campaign/{id}',
      tags: ['Campaigns'],
      summary: 'Get Campaign V2',
    })
    .input(
      type({
        id: type('string.uuid'),
        'includeCounters?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(CampaignSummarySchema),
  deleteV2CampaignId: oc
    .route({
      method: 'DELETE',
      path: '/v2/campaign/{id}',
      tags: ['Campaigns'],
      summary: 'Delete Campaign',
    })
    .input(type({ id: type('string.uuid') }))
    .output(CampaignSchema),
  patchV2CampaignId: oc
    .route({
      method: 'PATCH',
      path: '/v2/campaign/{id}',
      tags: ['Campaigns'],
      summary: 'Update Campaign',
    })
    .input(
      type({
        id: type('string.uuid'),
        'name?': type('string').describe(
          'This is the name of the campaign. This is just for your own reference.',
        ),
        'assistantId?': type('string').describe(
          'This is the assistant ID that will be used for the campaign calls.\nCan only be updated if campaign is not in progress or has ended.',
        ),
        'workflowId?': type('string').describe(
          'This is the workflow ID that will be used for the campaign calls.\nCan only be updated if campaign is not in progress or has ended.',
        ),
        'squadId?': type('string').describe(
          'This is the squad ID that will be used for the campaign calls.\nCan only be updated if campaign is not in progress or has ended.',
        ),
        'phoneNumberId?': type('string').describe(
          'This is the phone number ID that will be used for the campaign calls.\nCan only be updated if campaign is not in progress or has ended.\nNote: `phoneNumberId` and `dialPlan` are mutually exclusive.',
        ),
        'dialPlan?': type(DialPlanEntrySchema)
          .array()
          .describe(
            'This is a list of dial entries, each specifying a phone number and the customers to call using that number. Can only be updated if campaign is not in progress or has ended. Note: phoneNumberId and dialPlan are mutually exclusive.',
          ),
        'schedulePlan?': SchedulePlanSchema.describe(
          'This is the schedule plan for the campaign.\nCan only be updated if campaign is not in progress or has ended.',
        ),
        'status?': type("'ended' | 'cancelled'").describe(
          "Set to 'cancelled' to stop the campaign ('ended' is a V1 alias). Scheduled\ncalls are deleted; in-progress calls are allowed to finish.",
        ),
      }),
    )
    .output(CampaignSchema),
  getCampaignId: oc
    .route({ method: 'GET', path: '/campaign/{id}', tags: ['Campaigns'], summary: 'Get Campaign' })
    .input(type({ id: type('string.uuid') }))
    .output(CampaignSchema),
  deleteCampaignId: oc
    .route({
      method: 'DELETE',
      path: '/campaign/{id}',
      tags: ['Campaigns'],
      summary: 'Delete Campaign',
    })
    .input(type({ id: type('string.uuid') }))
    .output(CampaignSchema),
  patchCampaignId: oc
    .route({
      method: 'PATCH',
      path: '/campaign/{id}',
      tags: ['Campaigns'],
      summary: 'Update Campaign',
    })
    .input(
      type({
        id: type('string.uuid'),
        'name?': type('string').describe(
          'This is the name of the campaign. This is just for your own reference.',
        ),
        'assistantId?': type('string').describe(
          'This is the assistant ID that will be used for the campaign calls.\nCan only be updated if campaign is not in progress or has ended.',
        ),
        'workflowId?': type('string').describe(
          'This is the workflow ID that will be used for the campaign calls.\nCan only be updated if campaign is not in progress or has ended.',
        ),
        'squadId?': type('string').describe(
          'This is the squad ID that will be used for the campaign calls.\nCan only be updated if campaign is not in progress or has ended.',
        ),
        'phoneNumberId?': type('string').describe(
          'This is the phone number ID that will be used for the campaign calls.\nCan only be updated if campaign is not in progress or has ended.\nNote: `phoneNumberId` and `dialPlan` are mutually exclusive.',
        ),
        'dialPlan?': type(DialPlanEntrySchema)
          .array()
          .describe(
            'This is a list of dial entries, each specifying a phone number and the customers to call using that number. Can only be updated if campaign is not in progress or has ended. Note: phoneNumberId and dialPlan are mutually exclusive.',
          ),
        'schedulePlan?': SchedulePlanSchema.describe(
          'This is the schedule plan for the campaign.\nCan only be updated if campaign is not in progress or has ended.',
        ),
        'status?': type("'ended' | 'cancelled'").describe(
          "Set to 'cancelled' to stop the campaign ('ended' is a V1 alias). Scheduled\ncalls are deleted; in-progress calls are allowed to finish.",
        ),
      }),
    )
    .output(CampaignSchema),
  getV2CampaignIdContacts: oc
    .route({
      method: 'GET',
      path: '/v2/campaign/{id}/contacts',
      tags: ['Campaigns'],
      summary: 'Get Campaign V2 Contacts',
    })
    .input(
      type({
        id: type('string.uuid'),
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'contact.pending' | 'contact.dispatched' | 'contact.completed' | 'contact.failed' | 'contact.skipped' | 'contact.predial-failed'",
          ).array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 1000'),
        'sortBy?': type("'position' | 'status'"),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
      }),
    )
    .output(CampaignContactPaginatedResponseSchema),
  getSession: oc
    .route({ method: 'GET', path: '/session', tags: ['Sessions'], summary: 'List Sessions' })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
        ),
        'assistantId?': type('string'),
        'assistantIdAny?': type('string'),
        'squadId?': type('string'),
        'workflowId?': type('string'),
        'numberE164CheckEnabled?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'extension?': type('string').narrow(
          (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
        ),
        'assistantOverrides?': type('unknown'),
        'squadOverrides?': type('unknown'),
        'number?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
        'sipUri?': type('string'),
        'email?': type('string').narrow(
          (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
        ),
        'externalId?': type('string').narrow(
          (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
        ),
        'customerNumberAny?': type('string'),
        'idAny?': type('string'),
        'phoneNumberId?': type('string'),
        'phoneNumberIdAny?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'sortOrder?': type("'ASC' | 'DESC'"),
        'sortBy?': type("'createdAt' | 'duration' | 'cost'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 1000'),
        'createdAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(SessionPaginatedResponseSchema),
  postSession: oc
    .route({
      method: 'POST',
      path: '/session',
      tags: ['Sessions'],
      summary: 'Create Session',
      successStatus: 201,
    })
    .input(CreateSessionDTOSchema)
    .output(SessionSchema),
  getSessionId: oc
    .route({ method: 'GET', path: '/session/{id}', tags: ['Sessions'], summary: 'Get Session' })
    .input(type({ id: type('string.uuid') }))
    .output(SessionSchema),
  deleteSessionId: oc
    .route({
      method: 'DELETE',
      path: '/session/{id}',
      tags: ['Sessions'],
      summary: 'Delete Session',
    })
    .input(type({ id: type('string.uuid') }))
    .output(SessionSchema),
  patchSessionId: oc
    .route({
      method: 'PATCH',
      path: '/session/{id}',
      tags: ['Sessions'],
      summary: 'Update Session',
    })
    .input(
      type({
        id: type('string.uuid'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
          .describe('This is the new name for the session. Maximum length is 40 characters.'),
        'status?': type("'active' | 'completed'").describe(
          'This is the new status for the session.',
        ),
        'expirationSeconds?': type('number >= 60 & number <= 2592000').describe(
          'Session expiration time in seconds. Defaults to 24 hours (86400 seconds) if not set.',
        ),
        'messages?': type(
          type(
            type(
              type(type(SystemMessageSchema).or(UserMessageSchema)).or(AssistantMessageSchema),
            ).or(ToolMessageSchema),
          ).or(DeveloperMessageSchema),
        )
          .array()
          .describe('This is the updated array of chat messages.'),
      }),
    )
    .output(SessionSchema),
  getTrafficAllocations: oc
    .route({
      method: 'GET',
      path: '/traffic-allocations',
      tags: ['Traffic Allocations'],
      summary: 'List traffic allocations',
      description: "The append-only history of an assistant's allocations, newest first.",
    })
    .input(
      type({
        'assistantId?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'sortOrder?': type("'ASC' | 'DESC'"),
      }),
    )
    .output(TrafficAllocationPaginatedResponseSchema),
  postTrafficAllocations: oc
    .route({
      method: 'POST',
      path: '/traffic-allocations',
      tags: ['Traffic Allocations'],
      summary: 'Create traffic allocation',
      description:
        "Creates a new traffic allocation for an assistant, replacing the one currently in effect. To start or adjust a split, send targets naming published versions (such as \"v7\") with percentages totaling 100; allocationIntent is inferred as 'explicit'. To stop splitting and send every call to the newest published version, send allocationIntent 'follow-latest' with no targets field; stopping always names its intent, so a dropped targets field can never end a split by accident.",
      successStatus: 201,
    })
    .input(CreateTrafficAllocationDTOSchema)
    .output(TrafficAllocationSchema),
  getTrafficAllocationsLatest: oc
    .route({
      method: 'GET',
      path: '/traffic-allocations/latest',
      tags: ['Traffic Allocations'],
      summary: 'Get latest traffic allocation',
      description:
        'The allocation currently in effect for the assistant, with its targets. The response carries no allocation field when traffic splitting has never been configured.',
    })
    .input(type({ assistantId: type('string') }))
    .output(TrafficAllocationLatestResponseDTOSchema),
  getTrafficAllocationsMetrics: oc
    .route({
      method: 'GET',
      path: '/traffic-allocations/metrics',
      tags: ['Traffic Allocations'],
      summary: 'Get traffic split metrics',
      description:
        "Per-assistant-version call metrics over a time window: call counts, configured vs actual traffic share, duration, cost per minute, latency, ended reasons, a bucketed timeseries, and optional structured output aggregations. Calls with no assistant version are reported as an 'unversioned' row.",
    })
    .input(
      type({
        assistantId: type('string'),
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'bucket?': type("'hour' | 'day'"),
        'structuredOutputIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('unknown[]').and(type('unknown[] <= 5')),
        ),
      }),
    )
    .output(TrafficTabMetricsDTOSchema),
  getTrafficAllocationsId: oc
    .route({
      method: 'GET',
      path: '/traffic-allocations/{id}',
      tags: ['Traffic Allocations'],
      summary: 'Get traffic allocation',
      description:
        'Returns a single allocation by id, including its targets and actor attribution.',
    })
    .input(type({ id: type('string') }))
    .output(TrafficAllocationSchema),
  getPhoneNumber: oc
    .route({
      method: 'GET',
      path: '/phone-number',
      tags: ['Phone Numbers'],
      summary: 'List Phone Numbers',
    })
    .input(
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 1000'),
        'createdAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(
      type(
        type(
          type(
            type(
              type(type(ByoPhoneNumberSchema).and({ provider: "'byo-phone-number'" })).or(
                type(TwilioPhoneNumberSchema).and({ provider: "'twilio'" }),
              ),
            ).or(type(VonagePhoneNumberSchema).and({ provider: "'vonage'" })),
          ).or(type(VapiPhoneNumberSchema).and({ provider: "'vapi'" })),
        ).or(type(TelnyxPhoneNumberSchema).and({ provider: "'telnyx'" })),
      ).array(),
    ),
  postPhoneNumber: oc
    .route({
      method: 'POST',
      path: '/phone-number',
      tags: ['Phone Numbers'],
      summary: 'Create Phone Number',
      successStatus: 201,
    })
    .input(
      type(
        type(
          type(
            type(type(CreateByoPhoneNumberDTOSchema).and({ provider: "'byo-phone-number'" })).or(
              type(CreateTwilioPhoneNumberDTOSchema).and({ provider: "'twilio'" }),
            ),
          ).or(type(CreateVonagePhoneNumberDTOSchema).and({ provider: "'vonage'" })),
        ).or(type(CreateVapiPhoneNumberDTOSchema).and({ provider: "'vapi'" })),
      ).or(type(CreateTelnyxPhoneNumberDTOSchema).and({ provider: "'telnyx'" })),
    )
    .output(
      type(
        type(
          type(
            type(type(ByoPhoneNumberSchema).and({ provider: "'byo-phone-number'" })).or(
              type(TwilioPhoneNumberSchema).and({ provider: "'twilio'" }),
            ),
          ).or(type(VonagePhoneNumberSchema).and({ provider: "'vonage'" })),
        ).or(type(VapiPhoneNumberSchema).and({ provider: "'vapi'" })),
      ).or(type(TelnyxPhoneNumberSchema).and({ provider: "'telnyx'" })),
    ),
  getV2PhoneNumber: oc
    .route({
      method: 'GET',
      path: '/v2/phone-number',
      tags: ['Phone Numbers'],
      summary: 'List Phone Numbers',
    })
    .input(
      type({
        'search?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'sortOrder?': type("'ASC' | 'DESC'"),
        'sortBy?': type("'createdAt' | 'duration' | 'cost'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 1000'),
        'createdAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(PhoneNumberPaginatedResponseSchema),
  getPhoneNumberId: oc
    .route({
      method: 'GET',
      path: '/phone-number/{id}',
      tags: ['Phone Numbers'],
      summary: 'Get Phone Number',
    })
    .input(type({ id: type('string.uuid') }))
    .output(
      type(
        type(
          type(
            type(type(ByoPhoneNumberSchema).and({ provider: "'byo-phone-number'" })).or(
              type(TwilioPhoneNumberSchema).and({ provider: "'twilio'" }),
            ),
          ).or(type(VonagePhoneNumberSchema).and({ provider: "'vonage'" })),
        ).or(type(VapiPhoneNumberSchema).and({ provider: "'vapi'" })),
      ).or(type(TelnyxPhoneNumberSchema).and({ provider: "'telnyx'" })),
    ),
  deletePhoneNumberId: oc
    .route({
      method: 'DELETE',
      path: '/phone-number/{id}',
      tags: ['Phone Numbers'],
      summary: 'Delete Phone Number',
    })
    .input(type({ id: type('string.uuid') }))
    .output(
      type(
        type(
          type(
            type(type(ByoPhoneNumberSchema).and({ provider: "'byo-phone-number'" })).or(
              type(TwilioPhoneNumberSchema).and({ provider: "'twilio'" }),
            ),
          ).or(type(VonagePhoneNumberSchema).and({ provider: "'vonage'" })),
        ).or(type(VapiPhoneNumberSchema).and({ provider: "'vapi'" })),
      ).or(type(TelnyxPhoneNumberSchema).and({ provider: "'telnyx'" })),
    ),
  patchPhoneNumberId: oc
    .route({
      method: 'PATCH',
      path: '/phone-number/{id}',
      tags: ['Phone Numbers'],
      summary: 'Update Phone Number',
    })
    .input(type({ id: type('string.uuid') }))
    .output(
      type(
        type(
          type(
            type(type(ByoPhoneNumberSchema).and({ provider: "'byo-phone-number'" })).or(
              type(TwilioPhoneNumberSchema).and({ provider: "'twilio'" }),
            ),
          ).or(type(VonagePhoneNumberSchema).and({ provider: "'vonage'" })),
        ).or(type(VapiPhoneNumberSchema).and({ provider: "'vapi'" })),
      ).or(type(TelnyxPhoneNumberSchema).and({ provider: "'telnyx'" })),
    ),
  getTool: oc
    .route({ method: 'GET', path: '/tool', tags: ['Tools'], summary: 'List Tools' })
    .input(
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 1000'),
        'createdAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(ApiRequestToolSchema).and({
                                                          type: "'apiRequest'",
                                                        }),
                                                      ).or(
                                                        type(CodeToolSchema).and({
                                                          type: "'code'",
                                                        }),
                                                      ),
                                                    ).or(
                                                      type(DtmfToolSchema).and({ type: "'dtmf'" }),
                                                    ),
                                                  ).or(
                                                    type(EndCallToolSchema).and({
                                                      type: "'endCall'",
                                                    }),
                                                  ),
                                                ).or(
                                                  type(FunctionToolSchema).and({
                                                    type: "'function'",
                                                  }),
                                                ),
                                              ).or(
                                                type(KnowledgeBaseToolSchema).and({
                                                  type: "'knowledgeBase'",
                                                }),
                                              ),
                                            ).or(type(GhlToolSchema).and({ type: "'GhlTool'" })),
                                          ).or(
                                            type(TransferCallToolSchema).and({
                                              type: "'transferCall'",
                                            }),
                                          ),
                                        ).or(type(HandoffToolSchema).and({ type: "'handoff'" })),
                                      ).or(type(BashToolSchema).and({ type: "'bash'" })),
                                    ).or(type(ComputerToolSchema).and({ type: "'computer'" })),
                                  ).or(type(TextEditorToolSchema).and({ type: "'textEditor'" })),
                                ).or(type(QueryToolSchema).and({ type: "'query'" })),
                              ).or(
                                type(GoogleCalendarCreateEventToolSchema).and({
                                  type: "'google.calendar.event.create'",
                                }),
                              ),
                            ).or(
                              type(GoogleSheetsRowAppendToolSchema).and({
                                type: "'google.sheets.row.append'",
                              }),
                            ),
                          ).or(
                            type(GoogleCalendarCheckAvailabilityToolSchema).and({
                              type: "'google.calendar.availability.check'",
                            }),
                          ),
                        ).or(
                          type(SlackSendMessageToolSchema).and({ type: "'slack.message.send'" }),
                        ),
                      ).or(type(SmsToolSchema).and({ type: "'sms'" })),
                    ).or(type(McpToolSchema).and({ type: "'mcp'" })),
                  ).or(
                    type(GoHighLevelCalendarAvailabilityToolSchema).and({
                      type: "'gohighlevel.calendar.availability.check'",
                    }),
                  ),
                ).or(
                  type(GoHighLevelCalendarEventCreateToolSchema).and({
                    type: "'gohighlevel.calendar.event.create'",
                  }),
                ),
              ).or(
                type(GoHighLevelContactCreateToolSchema).and({
                  type: "'gohighlevel.contact.create'",
                }),
              ),
            ).or(type(GoHighLevelContactGetToolSchema).and({ type: "'gohighlevel.contact.get'" })),
          ).or(type(SipRequestToolSchema).and({ type: "'sipRequest'" })),
        ).or(type(VoicemailToolSchema).and({ type: "'voicemail'" })),
      ).array(),
    ),
  postTool: oc
    .route({
      method: 'POST',
      path: '/tool',
      tags: ['Tools'],
      summary: 'Create Tool',
      successStatus: 201,
    })
    .input(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(CreateApiRequestToolDTOSchema).and({
                                                    type: "'apiRequest'",
                                                  }),
                                                ).or(
                                                  type(CreateCodeToolDTOSchema).and({
                                                    type: "'CreateCodeToolDTO'",
                                                  }),
                                                ),
                                              ).or(
                                                type(CreateDtmfToolDTOSchema).and({
                                                  type: "'dtmf'",
                                                }),
                                              ),
                                            ).or(
                                              type(CreateEndCallToolDTOSchema).and({
                                                type: "'endCall'",
                                              }),
                                            ),
                                          ).or(
                                            type(CreateFunctionToolDTOSchema).and({
                                              type: "'function'",
                                            }),
                                          ),
                                        ).or(
                                          type(CreateTransferCallToolDTOSchema).and({
                                            type: "'transferCall'",
                                          }),
                                        ),
                                      ).or(
                                        type(CreateHandoffToolDTOSchema).and({ type: "'handoff'" }),
                                      ),
                                    ).or(type(CreateBashToolDTOSchema).and({ type: "'bash'" })),
                                  ).or(
                                    type(CreateComputerToolDTOSchema).and({ type: "'computer'" }),
                                  ),
                                ).or(
                                  type(CreateTextEditorToolDTOSchema).and({ type: "'textEditor'" }),
                                ),
                              ).or(type(CreateQueryToolDTOSchema).and({ type: "'query'" })),
                            ).or(
                              type(CreateGoogleCalendarCreateEventToolDTOSchema).and({
                                type: "'google.calendar.event.create'",
                              }),
                            ),
                          ).or(
                            type(CreateGoogleSheetsRowAppendToolDTOSchema).and({
                              type: "'google.sheets.row.append'",
                            }),
                          ),
                        ).or(
                          type(CreateGoogleCalendarCheckAvailabilityToolDTOSchema).and({
                            type: "'google.calendar.availability.check'",
                          }),
                        ),
                      ).or(
                        type(CreateSlackSendMessageToolDTOSchema).and({
                          type: "'slack.message.send'",
                        }),
                      ),
                    ).or(type(CreateSmsToolDTOSchema).and({ type: "'sms'" })),
                  ).or(type(CreateMcpToolDTOSchema).and({ type: "'mcp'" })),
                ).or(
                  type(CreateGoHighLevelCalendarAvailabilityToolDTOSchema).and({
                    type: "'gohighlevel.calendar.availability.check'",
                  }),
                ),
              ).or(
                type(CreateGoHighLevelCalendarEventCreateToolDTOSchema).and({
                  type: "'gohighlevel.calendar.event.create'",
                }),
              ),
            ).or(
              type(CreateGoHighLevelContactCreateToolDTOSchema).and({
                type: "'gohighlevel.contact.create'",
              }),
            ),
          ).or(
            type(CreateGoHighLevelContactGetToolDTOSchema).and({
              type: "'gohighlevel.contact.get'",
            }),
          ),
        ).or(type(CreateSipRequestToolDTOSchema).and({ type: "'sipRequest'" })),
      ).or(type(CreateVoicemailToolDTOSchema).and({ type: "'voicemail'" })),
    )
    .output(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(ApiRequestToolSchema).and({
                                                        type: "'apiRequest'",
                                                      }),
                                                    ).or(
                                                      type(CodeToolSchema).and({ type: "'code'" }),
                                                    ),
                                                  ).or(
                                                    type(DtmfToolSchema).and({ type: "'dtmf'" }),
                                                  ),
                                                ).or(
                                                  type(EndCallToolSchema).and({
                                                    type: "'endCall'",
                                                  }),
                                                ),
                                              ).or(
                                                type(FunctionToolSchema).and({
                                                  type: "'function'",
                                                }),
                                              ),
                                            ).or(
                                              type(KnowledgeBaseToolSchema).and({
                                                type: "'knowledgeBase'",
                                              }),
                                            ),
                                          ).or(type(GhlToolSchema).and({ type: "'GhlTool'" })),
                                        ).or(
                                          type(TransferCallToolSchema).and({
                                            type: "'transferCall'",
                                          }),
                                        ),
                                      ).or(type(HandoffToolSchema).and({ type: "'handoff'" })),
                                    ).or(type(BashToolSchema).and({ type: "'bash'" })),
                                  ).or(type(ComputerToolSchema).and({ type: "'computer'" })),
                                ).or(type(TextEditorToolSchema).and({ type: "'textEditor'" })),
                              ).or(type(QueryToolSchema).and({ type: "'query'" })),
                            ).or(
                              type(GoogleCalendarCreateEventToolSchema).and({
                                type: "'google.calendar.event.create'",
                              }),
                            ),
                          ).or(
                            type(GoogleSheetsRowAppendToolSchema).and({
                              type: "'google.sheets.row.append'",
                            }),
                          ),
                        ).or(
                          type(GoogleCalendarCheckAvailabilityToolSchema).and({
                            type: "'google.calendar.availability.check'",
                          }),
                        ),
                      ).or(type(SlackSendMessageToolSchema).and({ type: "'slack.message.send'" })),
                    ).or(type(SmsToolSchema).and({ type: "'sms'" })),
                  ).or(type(McpToolSchema).and({ type: "'mcp'" })),
                ).or(
                  type(GoHighLevelCalendarAvailabilityToolSchema).and({
                    type: "'gohighlevel.calendar.availability.check'",
                  }),
                ),
              ).or(
                type(GoHighLevelCalendarEventCreateToolSchema).and({
                  type: "'gohighlevel.calendar.event.create'",
                }),
              ),
            ).or(
              type(GoHighLevelContactCreateToolSchema).and({
                type: "'gohighlevel.contact.create'",
              }),
            ),
          ).or(type(GoHighLevelContactGetToolSchema).and({ type: "'gohighlevel.contact.get'" })),
        ).or(type(SipRequestToolSchema).and({ type: "'sipRequest'" })),
      ).or(type(VoicemailToolSchema).and({ type: "'voicemail'" })),
    ),
  getToolId: oc
    .route({ method: 'GET', path: '/tool/{id}', tags: ['Tools'], summary: 'Get Tool' })
    .input(type({ id: type('string.uuid') }))
    .output(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(ApiRequestToolSchema).and({
                                                        type: "'apiRequest'",
                                                      }),
                                                    ).or(
                                                      type(CodeToolSchema).and({ type: "'code'" }),
                                                    ),
                                                  ).or(
                                                    type(DtmfToolSchema).and({ type: "'dtmf'" }),
                                                  ),
                                                ).or(
                                                  type(EndCallToolSchema).and({
                                                    type: "'endCall'",
                                                  }),
                                                ),
                                              ).or(
                                                type(FunctionToolSchema).and({
                                                  type: "'function'",
                                                }),
                                              ),
                                            ).or(
                                              type(KnowledgeBaseToolSchema).and({
                                                type: "'knowledgeBase'",
                                              }),
                                            ),
                                          ).or(type(GhlToolSchema).and({ type: "'GhlTool'" })),
                                        ).or(
                                          type(TransferCallToolSchema).and({
                                            type: "'transferCall'",
                                          }),
                                        ),
                                      ).or(type(HandoffToolSchema).and({ type: "'handoff'" })),
                                    ).or(type(BashToolSchema).and({ type: "'bash'" })),
                                  ).or(type(ComputerToolSchema).and({ type: "'computer'" })),
                                ).or(type(TextEditorToolSchema).and({ type: "'textEditor'" })),
                              ).or(type(QueryToolSchema).and({ type: "'query'" })),
                            ).or(
                              type(GoogleCalendarCreateEventToolSchema).and({
                                type: "'google.calendar.event.create'",
                              }),
                            ),
                          ).or(
                            type(GoogleSheetsRowAppendToolSchema).and({
                              type: "'google.sheets.row.append'",
                            }),
                          ),
                        ).or(
                          type(GoogleCalendarCheckAvailabilityToolSchema).and({
                            type: "'google.calendar.availability.check'",
                          }),
                        ),
                      ).or(type(SlackSendMessageToolSchema).and({ type: "'slack.message.send'" })),
                    ).or(type(SmsToolSchema).and({ type: "'sms'" })),
                  ).or(type(McpToolSchema).and({ type: "'mcp'" })),
                ).or(
                  type(GoHighLevelCalendarAvailabilityToolSchema).and({
                    type: "'gohighlevel.calendar.availability.check'",
                  }),
                ),
              ).or(
                type(GoHighLevelCalendarEventCreateToolSchema).and({
                  type: "'gohighlevel.calendar.event.create'",
                }),
              ),
            ).or(
              type(GoHighLevelContactCreateToolSchema).and({
                type: "'gohighlevel.contact.create'",
              }),
            ),
          ).or(type(GoHighLevelContactGetToolSchema).and({ type: "'gohighlevel.contact.get'" })),
        ).or(type(SipRequestToolSchema).and({ type: "'sipRequest'" })),
      ).or(type(VoicemailToolSchema).and({ type: "'voicemail'" })),
    ),
  deleteToolId: oc
    .route({ method: 'DELETE', path: '/tool/{id}', tags: ['Tools'], summary: 'Delete Tool' })
    .input(type({ id: type('string.uuid') }))
    .output(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(ApiRequestToolSchema).and({
                                                        type: "'apiRequest'",
                                                      }),
                                                    ).or(
                                                      type(CodeToolSchema).and({ type: "'code'" }),
                                                    ),
                                                  ).or(
                                                    type(DtmfToolSchema).and({ type: "'dtmf'" }),
                                                  ),
                                                ).or(
                                                  type(EndCallToolSchema).and({
                                                    type: "'endCall'",
                                                  }),
                                                ),
                                              ).or(
                                                type(FunctionToolSchema).and({
                                                  type: "'function'",
                                                }),
                                              ),
                                            ).or(
                                              type(KnowledgeBaseToolSchema).and({
                                                type: "'knowledgeBase'",
                                              }),
                                            ),
                                          ).or(type(GhlToolSchema).and({ type: "'GhlTool'" })),
                                        ).or(
                                          type(TransferCallToolSchema).and({
                                            type: "'transferCall'",
                                          }),
                                        ),
                                      ).or(type(HandoffToolSchema).and({ type: "'handoff'" })),
                                    ).or(type(BashToolSchema).and({ type: "'bash'" })),
                                  ).or(type(ComputerToolSchema).and({ type: "'computer'" })),
                                ).or(type(TextEditorToolSchema).and({ type: "'textEditor'" })),
                              ).or(type(QueryToolSchema).and({ type: "'query'" })),
                            ).or(
                              type(GoogleCalendarCreateEventToolSchema).and({
                                type: "'google.calendar.event.create'",
                              }),
                            ),
                          ).or(
                            type(GoogleSheetsRowAppendToolSchema).and({
                              type: "'google.sheets.row.append'",
                            }),
                          ),
                        ).or(
                          type(GoogleCalendarCheckAvailabilityToolSchema).and({
                            type: "'google.calendar.availability.check'",
                          }),
                        ),
                      ).or(type(SlackSendMessageToolSchema).and({ type: "'slack.message.send'" })),
                    ).or(type(SmsToolSchema).and({ type: "'sms'" })),
                  ).or(type(McpToolSchema).and({ type: "'mcp'" })),
                ).or(
                  type(GoHighLevelCalendarAvailabilityToolSchema).and({
                    type: "'gohighlevel.calendar.availability.check'",
                  }),
                ),
              ).or(
                type(GoHighLevelCalendarEventCreateToolSchema).and({
                  type: "'gohighlevel.calendar.event.create'",
                }),
              ),
            ).or(
              type(GoHighLevelContactCreateToolSchema).and({
                type: "'gohighlevel.contact.create'",
              }),
            ),
          ).or(type(GoHighLevelContactGetToolSchema).and({ type: "'gohighlevel.contact.get'" })),
        ).or(type(SipRequestToolSchema).and({ type: "'sipRequest'" })),
      ).or(type(VoicemailToolSchema).and({ type: "'voicemail'" })),
    ),
  patchToolId: oc
    .route({ method: 'PATCH', path: '/tool/{id}', tags: ['Tools'], summary: 'Update Tool' })
    .input(type({ id: type('string.uuid') }))
    .output(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(ApiRequestToolSchema).and({
                                                        type: "'apiRequest'",
                                                      }),
                                                    ).or(
                                                      type(CodeToolSchema).and({ type: "'code'" }),
                                                    ),
                                                  ).or(
                                                    type(DtmfToolSchema).and({ type: "'dtmf'" }),
                                                  ),
                                                ).or(
                                                  type(EndCallToolSchema).and({
                                                    type: "'endCall'",
                                                  }),
                                                ),
                                              ).or(
                                                type(FunctionToolSchema).and({
                                                  type: "'function'",
                                                }),
                                              ),
                                            ).or(
                                              type(KnowledgeBaseToolSchema).and({
                                                type: "'knowledgeBase'",
                                              }),
                                            ),
                                          ).or(type(GhlToolSchema).and({ type: "'GhlTool'" })),
                                        ).or(
                                          type(TransferCallToolSchema).and({
                                            type: "'transferCall'",
                                          }),
                                        ),
                                      ).or(type(HandoffToolSchema).and({ type: "'handoff'" })),
                                    ).or(type(BashToolSchema).and({ type: "'bash'" })),
                                  ).or(type(ComputerToolSchema).and({ type: "'computer'" })),
                                ).or(type(TextEditorToolSchema).and({ type: "'textEditor'" })),
                              ).or(type(QueryToolSchema).and({ type: "'query'" })),
                            ).or(
                              type(GoogleCalendarCreateEventToolSchema).and({
                                type: "'google.calendar.event.create'",
                              }),
                            ),
                          ).or(
                            type(GoogleSheetsRowAppendToolSchema).and({
                              type: "'google.sheets.row.append'",
                            }),
                          ),
                        ).or(
                          type(GoogleCalendarCheckAvailabilityToolSchema).and({
                            type: "'google.calendar.availability.check'",
                          }),
                        ),
                      ).or(type(SlackSendMessageToolSchema).and({ type: "'slack.message.send'" })),
                    ).or(type(SmsToolSchema).and({ type: "'sms'" })),
                  ).or(type(McpToolSchema).and({ type: "'mcp'" })),
                ).or(
                  type(GoHighLevelCalendarAvailabilityToolSchema).and({
                    type: "'gohighlevel.calendar.availability.check'",
                  }),
                ),
              ).or(
                type(GoHighLevelCalendarEventCreateToolSchema).and({
                  type: "'gohighlevel.calendar.event.create'",
                }),
              ),
            ).or(
              type(GoHighLevelContactCreateToolSchema).and({
                type: "'gohighlevel.contact.create'",
              }),
            ),
          ).or(type(GoHighLevelContactGetToolSchema).and({ type: "'gohighlevel.contact.get'" })),
        ).or(type(SipRequestToolSchema).and({ type: "'sipRequest'" })),
      ).or(type(VoicemailToolSchema).and({ type: "'voicemail'" })),
    ),
  getFile: oc
    .route({ method: 'GET', path: '/file', tags: ['Files'], summary: 'List Files' })
    .input(type({ 'purpose?': type("'assistant' | 'composer-attachment' | 'knowledge-base-v2'") }))
    .output(type(FileSchema).array()),
  postFile: oc
    .route({
      method: 'POST',
      path: '/file',
      tags: ['Files'],
      summary: 'Upload File',
      successStatus: 201,
      successDescription: 'File uploaded successfully',
    })
    .output(FileSchema),
  getFileId: oc
    .route({ method: 'GET', path: '/file/{id}', tags: ['Files'], summary: 'Get File' })
    .input(type({ id: type('string.uuid') }))
    .output(FileSchema),
  deleteFileId: oc
    .route({ method: 'DELETE', path: '/file/{id}', tags: ['Files'], summary: 'Delete File' })
    .input(type({ id: type('string.uuid') }))
    .output(FileSchema),
  patchFileId: oc
    .route({ method: 'PATCH', path: '/file/{id}', tags: ['Files'], summary: 'Update File' })
    .input(
      type({
        id: type('string.uuid'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
          .describe('This is the name of the file. This is just for your own reference.'),
      }),
    )
    .output(FileSchema),
  getV2KnowledgeBase: oc
    .route({
      method: 'GET',
      path: '/v2/knowledge-base',
      tags: ['Knowledge Bases V2'],
      summary: 'List Knowledge Bases V2',
    })
    .input(
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 1000'),
      }),
    )
    .output(type(KnowledgeBaseV2Schema).array()),
  postV2KnowledgeBase: oc
    .route({
      method: 'POST',
      path: '/v2/knowledge-base',
      tags: ['Knowledge Bases V2'],
      summary: 'Create a Knowledge Base V2',
      successStatus: 201,
    })
    .input(CreateKnowledgeBaseV2DTOSchema)
    .output(KnowledgeBaseV2Schema),
  getV2KnowledgeBaseIdFile: oc
    .route({
      method: 'GET',
      path: '/v2/knowledge-base/{id}/file',
      tags: ['Knowledge Bases V2'],
      summary: 'List files in a Knowledge Base V2',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type(KnowledgeBaseV2FileSchema).array()),
  postV2KnowledgeBaseIdFile: oc
    .route({
      method: 'POST',
      path: '/v2/knowledge-base/{id}/file',
      tags: ['Knowledge Bases V2'],
      summary: 'Attach and ingest a file',
      successStatus: 201,
    })
    .input(type({ id: type('string.uuid'), fileId: type('string') }))
    .output(KnowledgeBaseV2FileSchema),
  deleteV2KnowledgeBaseIdFileFileId: oc
    .route({
      method: 'DELETE',
      path: '/v2/knowledge-base/{id}/file/{fileId}',
      tags: ['Knowledge Bases V2'],
      summary: 'Detach a file',
    })
    .input(type({ id: type('string.uuid'), fileId: type('string.uuid') }))
    .output(KnowledgeBaseV2FileSchema),
  postV2KnowledgeBaseIdFileFileIdRetry: oc
    .route({
      method: 'POST',
      path: '/v2/knowledge-base/{id}/file/{fileId}/retry',
      tags: ['Knowledge Bases V2'],
      summary: 'Retry indexing a failed file',
      successStatus: 201,
    })
    .input(type({ id: type('string.uuid'), fileId: type('string.uuid') }))
    .output(KnowledgeBaseV2FileSchema),
  getV2KnowledgeBaseId: oc
    .route({
      method: 'GET',
      path: '/v2/knowledge-base/{id}',
      tags: ['Knowledge Bases V2'],
      summary: 'Get a Knowledge Base V2',
    })
    .input(type({ id: type('string.uuid') }))
    .output(KnowledgeBaseV2WithFilesSchema),
  deleteV2KnowledgeBaseId: oc
    .route({
      method: 'DELETE',
      path: '/v2/knowledge-base/{id}',
      tags: ['Knowledge Bases V2'],
      summary: 'Delete a Knowledge Base V2',
    })
    .input(type({ id: type('string.uuid') }))
    .output(KnowledgeBaseV2Schema),
  patchV2KnowledgeBaseId: oc
    .route({
      method: 'PATCH',
      path: '/v2/knowledge-base/{id}',
      tags: ['Knowledge Bases V2'],
      summary: 'Update a Knowledge Base V2',
    })
    .input(
      type({
        id: type('string.uuid'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters')),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        ).or('null'),
      }),
    )
    .output(KnowledgeBaseV2Schema),
  getStructuredOutput: oc
    .route({
      method: 'GET',
      path: '/structured-output',
      tags: ['Structured Outputs'],
      summary: 'List Structured Outputs',
    })
    .input(
      type({
        'id?': type('string'),
        'name?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'sortOrder?': type("'ASC' | 'DESC'"),
        'sortBy?': type("'createdAt' | 'duration' | 'cost'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 1000'),
        'createdAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(StructuredOutputPaginatedResponseSchema),
  postStructuredOutput: oc
    .route({
      method: 'POST',
      path: '/structured-output',
      tags: ['Structured Outputs'],
      summary: 'Create Structured Output',
      successStatus: 201,
    })
    .input(CreateStructuredOutputDTOSchema)
    .output(StructuredOutputSchema),
  getStructuredOutputId: oc
    .route({
      method: 'GET',
      path: '/structured-output/{id}',
      tags: ['Structured Outputs'],
      summary: 'Get Structured Output',
    })
    .input(type({ id: type('string.uuid') }))
    .output(StructuredOutputSchema),
  deleteStructuredOutputId: oc
    .route({
      method: 'DELETE',
      path: '/structured-output/{id}',
      tags: ['Structured Outputs'],
      summary: 'Delete Structured Output',
    })
    .input(type({ id: type('string.uuid') }))
    .output(StructuredOutputSchema),
  patchStructuredOutputId: oc
    .route({
      method: 'PATCH',
      path: '/structured-output/{id}',
      tags: ['Structured Outputs'],
      summary: 'Update Structured Output',
    })
    .input(
      type({
        id: type('string.uuid'),
        schemaOverride: type('string'),
        'type?': type("'ai' | 'regex'").describe(
          "This is the type of structured output.\n\n- 'ai': Uses an LLM to extract structured data from the conversation (default).\n- 'regex': Uses a regex pattern to extract data from the transcript without an LLM.",
        ),
        'regex?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            "This is the regex pattern to match against the transcript.\n\nSimulation evaluations use a canonical transcript built from recorded messages:\nUser: and AI: dialogue, AI: tool_calls: JSON name/arguments records, and\nAI: tool_call_results: JSON results. System messages are excluded. These\nfixed labels apply even when custom artifact transcript labels are configured.\nTool payloads participate in first-match and all-match extraction in event order.\nAn empty message array falls back to the supplied transcript verbatim.\nProduction-call extraction and call preview use their existing transcripts,\nso previewing the same output on a simulation's call can return a different result.\n\nOnly used when type is 'regex'. Supports both raw patterns (e.g. '\\d+') and\nregex literal format (e.g. '/\\d+/gi'). Uses RE2 syntax for safety.\n\nThe result depends on the schema type:\n- boolean: true if the pattern matches, false otherwise\n- string: the first match or first capture group\n- number/integer: the first match parsed as a number\n- array: all matches",
          ),
        'compliancePlan?': ComplianceOverrideSchema.describe(
          'Compliance configuration for this output. Only enable overrides if no sensitive data will be stored.',
        ),
        'conditions?': type(
          type(
            type(type(MinMessagesConditionSchema).or(MinCallDurationConditionSchema)).or(
              EndedReasonConditionSchema,
            ),
          ).array(),
        )
          .or('null')
          .describe(
            'These are the conditions that gate the execution of this structured output. Every condition must pass for the structured output to run (AND semantics). When omitted or empty, no user-defined conditions gate this output. Send null to clear a previously saved gate.',
          ),
        'model?': type(
          type(
            type(type(WorkflowOpenAIModelSchema).or(WorkflowAnthropicModelSchema)).or(
              WorkflowAnthropicBedrockModelSchema,
            ),
          ).or(WorkflowGoogleModelSchema),
        )
          .or(WorkflowCustomModelSchema)
          .describe(
            "This is the model that will be used to extract the structured output.\n\nTo provide your own custom system and user prompts for structured output extraction, populate the messages array with your system and user messages. You can specify liquid templating in your system and user messages.\nFor text extraction, you must reference 'transcript', 'messages', or 'messagesWithConfidence' with the `{{}}` syntax to access the conversation history.\nIn structured outputs, `{{messages}}` includes conversation text and tool calls/results but omits caller transcription-confidence fields. Text extraction can use `{{messagesWithConfidence}}` when the output needs the original message history with transcription confidence. These variables also apply in structured-output schema descriptions. Audio-targeted (`messages-with-audio`) extraction ignores custom messages. Stored call artifacts and API messages retain their confidence data.\nBetween the system or user messages, you must reference a variation of the structured output with the `{{}}` syntax to access the structured output definition.\ni.e.:\n`{{structuredOutput}}`\n`{{structuredOutput.name}}`\n`{{structuredOutput.description}}`\n`{{structuredOutput.schema}}`\n\nIf model is not specified, GPT-4.1 will be used by default for extraction, utilizing default system and user prompts.\nIf messages or required fields are not specified, the default system and user prompts will be used.",
          ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
          .describe('This is the name of the structured output.'),
        'description?': type('string').describe(
          'This is the description of what the structured output extracts.\n\nUse this to provide context about what data will be extracted and how it will be used.',
        ),
        'assistantIds?': type('string[]').describe(
          "These are the assistant IDs that this structured output is linked to.\n\nWhen linked to assistants, this structured output will be available for extraction during those assistant's calls.",
        ),
        'workflowIds?': type('string[]').describe(
          "These are the workflow IDs that this structured output is linked to.\n\nWhen linked to workflows, this structured output will be available for extraction during those workflow's execution.",
        ),
        'schema?': JsonSchemaSchema.describe(
          'This is the JSON Schema definition for the structured output.\n\nDefines the structure and validation rules for the data that will be extracted. Supports all JSON Schema features including:\n- Objects and nested properties\n- Arrays and array validation\n- String, number, boolean, and null types\n- Enums and const values\n- Validation constraints (min/max, patterns, etc.)\n- Composition with allOf, anyOf, oneOf',
        ),
      }),
    )
    .output(StructuredOutputSchema),
  postStructuredOutputRun: oc
    .route({
      method: 'POST',
      path: '/structured-output/run',
      tags: ['Structured Outputs'],
      summary: 'Run Structured Output',
    })
    .input(StructuredOutputRunDTOSchema)
    .output(
      type(
        type(StructuredOutputRunPreviewResponseSchema).and(
          type({ '[string]': StructuredOutputRunResultSchema }),
        ),
      ).or(StructuredOutputRerunResponseSchema),
    ),
  getEvalSimulationPersonality: oc
    .route({
      method: 'GET',
      path: '/eval/simulation/personality',
      tags: ['Simulation Personalities'],
      summary: 'List Personalities',
    })
    .input(
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'sortOrder?': type("'ASC' | 'DESC'"),
        'sortBy?': type("'createdAt' | 'duration' | 'cost'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 1000'),
        'createdAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(PersonalitySchema).array()),
  postEvalSimulationPersonality: oc
    .route({
      method: 'POST',
      path: '/eval/simulation/personality',
      tags: ['Simulation Personalities'],
      summary: 'Create Personality',
      successStatus: 201,
    })
    .input(CreatePersonalityDTOSchema)
    .output(PersonalitySchema),
  getEvalSimulationPersonalityId: oc
    .route({
      method: 'GET',
      path: '/eval/simulation/personality/{id}',
      tags: ['Simulation Personalities'],
      summary: 'Get Personality',
    })
    .input(type({ id: type('string.uuid') }))
    .output(PersonalitySchema),
  deleteEvalSimulationPersonalityId: oc
    .route({
      method: 'DELETE',
      path: '/eval/simulation/personality/{id}',
      tags: ['Simulation Personalities'],
      summary: 'Delete Personality',
    })
    .input(type({ id: type('string.uuid') }))
    .output(PersonalitySchema),
  patchEvalSimulationPersonalityId: oc
    .route({
      method: 'PATCH',
      path: '/eval/simulation/personality/{id}',
      tags: ['Simulation Personalities'],
      summary: 'Update Personality',
    })
    .input(
      type({
        id: type('string.uuid'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
          .describe('This is the name of the personality.'),
        'assistant?': TransientAssistantDTOSchema.describe(
          'Complete assistant replacement. Omitted credentials and redacted server secrets are preserved when their endpoint URL is unchanged. Send credentials: [] to clear credentials; omit a server container to remove it.',
        ),
        'path?': type(
          type('string')
            .and(/\/^[a-zA-Z0-9][a-zA-Z0-9._-]*(?:\/[a-zA-Z0-9][a-zA-Z0-9._-]*){0,2}$\//)
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        )
          .or('null')
          .describe(
            'Optional folder path for organizing personalities.\nSupports up to 3 levels (e.g., "dept/feature/variant").\nSet to null to remove from folder.',
          ),
      }),
    )
    .output(PersonalitySchema),
  getEvalSimulationScenario: oc
    .route({
      method: 'GET',
      path: '/eval/simulation/scenario',
      tags: ['Simulation Scenarios'],
      summary: 'List Scenarios',
    })
    .input(
      type({
        'idAny?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'name?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'sortOrder?': type("'ASC' | 'DESC'"),
        'sortBy?': type("'createdAt' | 'duration' | 'cost'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 1000'),
        'createdAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(ScenarioSchema).array()),
  postEvalSimulationScenario: oc
    .route({
      method: 'POST',
      path: '/eval/simulation/scenario',
      tags: ['Simulation Scenarios'],
      summary: 'Create Scenario',
      successStatus: 201,
    })
    .input(CreateScenarioDTOSchema)
    .output(ScenarioSchema),
  getEvalSimulationScenarioId: oc
    .route({
      method: 'GET',
      path: '/eval/simulation/scenario/{id}',
      tags: ['Simulation Scenarios'],
      summary: 'Get Scenario',
    })
    .input(type({ id: type('string.uuid') }))
    .output(ScenarioSchema),
  deleteEvalSimulationScenarioId: oc
    .route({
      method: 'DELETE',
      path: '/eval/simulation/scenario/{id}',
      tags: ['Simulation Scenarios'],
      summary: 'Delete Scenario',
    })
    .input(type({ id: type('string.uuid') }))
    .output(ScenarioSchema),
  patchEvalSimulationScenarioId: oc
    .route({
      method: 'PATCH',
      path: '/eval/simulation/scenario/{id}',
      tags: ['Simulation Scenarios'],
      summary: 'Update Scenario',
    })
    .input(
      type({
        id: type('string.uuid'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
          .describe('This is the name of the scenario.'),
        'instructions?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe(
            'This is the script/instructions for the tester to follow during the simulation.',
          ),
        'evaluations?': type(EvaluationPlanItemSchema)
          .array()
          .describe(
            'This is the evaluation plan for the simulation.\nEach item defines a structured output to extract, or with `transcriptReplay` a built-in metric, and evaluates it\nagainst an expected value.',
          ),
        'hooks?': type(type(SimulationHookCallStartedSchema).or(SimulationHookCallEndedSchema))
          .array()
          .describe('Hooks to run on simulation lifecycle events'),
        'targetOverrides?': AssistantOverridesSchema.describe(
          'Complete override replacement. Omitted credentials and redacted server secrets are preserved when their endpoint URL is unchanged. Send credentials: [] to clear credentials; omit a server container to remove it.',
        ),
        'toolMocks?': type(ScenarioToolMockSchema).array(),
        'latencyExpectations?': type(type(LatencyExpectationSchema).array())
          .and(type('unknown[] <= 20'))
          .describe(
            'Latency ceilings for voice simulations. Omit to leave unchanged; send an\nempty array to remove all latency expectations.',
          ),
        'transcriptReplay?': type(TranscriptReplaySchema)
          .or('null')
          .describe(
            'Transcript replay settings. Omit to leave unchanged; send null to turn the\nscenario back into a normal simulation, which then needs instructions and\nat least one evaluation. Turning a scenario into a replay needs\n`evaluations: []` in the same request.',
          ),
        'path?': type(
          type('string')
            .and(/\/^[a-zA-Z0-9][a-zA-Z0-9._-]*(?:\/[a-zA-Z0-9][a-zA-Z0-9._-]*){0,2}$\//)
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        )
          .or('null')
          .describe(
            'Optional folder path for organizing scenarios.\nSupports up to 3 levels (e.g., "dept/feature/variant").\nSet to null to remove from folder.',
          ),
      }),
    )
    .output(ScenarioSchema),
  getEvalSimulationRun: oc
    .route({
      method: 'GET',
      path: '/eval/simulation/run',
      tags: ['Simulation Runs'],
      summary: 'List Simulation Runs',
    })
    .input(
      type({
        'suiteId?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]')
            .and(type('unknown[] <= 100'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'status?': type("'queued' | 'running' | 'ended'"),
        'filterStatus?': type("'passed' | 'failed' | 'running'"),
        'targetType?': type("'assistant' | 'squad'"),
        'targetId?': type('string.uuid'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'sortOrder?': type("'ASC' | 'DESC'"),
        'sortBy?': type("'createdAt' | 'duration' | 'cost'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 1000'),
        'createdAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(type(SimulationRunSchema).array()).or(SimulationRunsPaginatedResponseSchema)),
  postEvalSimulationRun: oc
    .route({
      method: 'POST',
      path: '/eval/simulation/run',
      tags: ['Simulation Runs'],
      summary: 'Create Simulation Run',
      successStatus: 201,
    })
    .input(CreateSimulationRunDTOSchema)
    .output(CreateSimulationRunResponseSchema),
  getEvalSimulationRunId: oc
    .route({
      method: 'GET',
      path: '/eval/simulation/run/{id}',
      tags: ['Simulation Runs'],
      summary: 'Get Simulation Run',
    })
    .input(type({ id: type('string.uuid') }))
    .output(SimulationRunSchema),
  patchEvalSimulationRunId: oc
    .route({
      method: 'PATCH',
      path: '/eval/simulation/run/{id}',
      tags: ['Simulation Runs'],
      summary: 'Cancel Simulation Run',
    })
    .input(type({ id: type('string.uuid') }))
    .output(SimulationRunSchema),
  getEvalSimulationRunIdItem: oc
    .route({
      method: 'GET',
      path: '/eval/simulation/run/{id}/item',
      tags: ['Simulation Runs', 'Simulation Run Items'],
      summary: 'List Simulation Run Items',
    })
    .input(
      type({
        id: type('string.uuid'),
        'simulationId?': type('string.uuid'),
        'runId?': type('string.uuid'),
        'status?': type("'queued' | 'running' | 'evaluating' | 'passed' | 'failed' | 'canceled'"),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'sortOrder?': type("'ASC' | 'DESC'"),
        'sortBy?': type("'createdAt' | 'duration' | 'cost'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 1000'),
        'createdAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(
      type(type(SimulationRunItemSchema).array()).or(SimulationRunItemsPaginatedResponseSchema),
    ),
  getEvalSimulationRunIdItemItemId: oc
    .route({
      method: 'GET',
      path: '/eval/simulation/run/{id}/item/{itemId}',
      tags: ['Simulation Runs', 'Simulation Run Items'],
      summary: 'Get Simulation Run Item',
    })
    .input(type({ id: type('string'), itemId: type('string') }))
    .output(SimulationRunItemSchema),
  patchEvalSimulationRunIdItemItemId: oc
    .route({
      method: 'PATCH',
      path: '/eval/simulation/run/{id}/item/{itemId}',
      tags: ['Simulation Runs', 'Simulation Run Items'],
      summary: 'Cancel Simulation Run Item',
    })
    .input(type({ id: type('string'), itemId: type('string') }))
    .output(SimulationRunItemSchema),
  postEvalSimulationRunIdItemItemIdGenerate: oc
    .route({
      method: 'POST',
      path: '/eval/simulation/run/{id}/item/{itemId}/generate',
      tags: ['Simulation Runs', 'Simulation Run Items'],
      summary: 'Generate Improvement Suggestions',
      successStatus: 201,
    })
    .input(
      type({
        id: type('string'),
        itemId: type('string'),
        force: type('string'),
        'persist?': type('string'),
      }),
    ),
  getEvalSimulationSuite: oc
    .route({
      method: 'GET',
      path: '/eval/simulation/suite',
      tags: ['Simulation Suites'],
      summary: 'List Simulation Suites',
      description:
        'Returns a pagination envelope when page, limit, name, assistantId, or squadId is supplied; otherwise returns the legacy array.',
    })
    .input(
      type({
        'assistantId?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]')
            .and(type('unknown[] <= 100'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'squadId?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]')
            .and(type('unknown[] <= 100'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'name?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'sortOrder?': type("'ASC' | 'DESC'"),
        'sortBy?': type("'createdAt' | 'duration' | 'cost'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 1000'),
        'createdAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(type(SimulationSuiteSchema).array()).or(SimulationSuitesPaginatedResponseSchema)),
  postEvalSimulationSuite: oc
    .route({
      method: 'POST',
      path: '/eval/simulation/suite',
      tags: ['Simulation Suites'],
      summary: 'Create Simulation Suite',
      successStatus: 201,
    })
    .input(CreateSimulationSuiteDTOSchema)
    .output(SimulationSuiteSchema),
  postEvalSimulationSuiteIdDuplicate: oc
    .route({
      method: 'POST',
      path: '/eval/simulation/suite/{id}/duplicate',
      tags: ['Simulation Suites'],
      summary: 'Duplicate simulation suite',
      successStatus: 201,
    })
    .input(type({ id: type('string.uuid') }))
    .output(SimulationSuiteSchema),
  getEvalSimulationSuiteId: oc
    .route({
      method: 'GET',
      path: '/eval/simulation/suite/{id}',
      tags: ['Simulation Suites'],
      summary: 'Get Simulation Suite',
    })
    .input(type({ id: type('string.uuid') }))
    .output(SimulationSuiteSchema),
  deleteEvalSimulationSuiteId: oc
    .route({
      method: 'DELETE',
      path: '/eval/simulation/suite/{id}',
      tags: ['Simulation Suites'],
      summary: 'Delete Simulation Suite',
    })
    .input(type({ id: type('string.uuid') }))
    .output(SimulationSuiteSchema),
  patchEvalSimulationSuiteId: oc
    .route({
      method: 'PATCH',
      path: '/eval/simulation/suite/{id}',
      tags: ['Simulation Suites'],
      summary: 'Update Simulation Suite',
    })
    .input(
      type({
        id: type('string.uuid'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
          .describe('This is the name of the simulation suite.'),
        'slackWebhookUrl?': type('string').describe(
          'This is the Slack webhook URL for notifications.',
        ),
        'simulationIds?': type('string[]').describe(
          'This is the list of simulation IDs to include in the suite (replaces existing).',
        ),
        'targetAssignments?': type(SimulationSuiteTargetAssignmentSchema)
          .array()
          .describe('Optional assistant or squad assignments (replaces existing).'),
        'path?': type(
          type('string')
            .and(/\/^[a-zA-Z0-9][a-zA-Z0-9._-]*(?:\/[a-zA-Z0-9][a-zA-Z0-9._-]*){0,2}$\//)
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        )
          .or('null')
          .describe(
            'Optional folder path for organizing simulation suites.\nSupports up to 3 levels (e.g., "dept/feature/variant").\nSet to null to remove from folder.',
          ),
      }),
    )
    .output(SimulationSuiteSchema),
  postEvalSimulationOnboardingRequirements: oc
    .route({
      method: 'POST',
      path: '/eval/simulation/onboarding/requirements',
      tags: ['Simulation Suites'],
      summary: 'Draft simulation requirements',
      description:
        "Generate draft test requirements from an assistant's prompt, tools, and handoff configuration. The response includes numbered requirements describing expected behavior and open questions about behavior that needs clarification. Use this endpoint before generating a simulation suite.\n\nReview the requirements and resolve any open questions. To revise a draft, send it as `previousDraft` together with natural-language `feedback` describing the changes or answers. Once the requirements are ready, pass them to `POST /eval/simulation/onboarding/suite`.\n\nRequests can take up to 2 minutes. Each organization can draft requirements 60 times per UTC day, shared with the dashboard. A 429 `SIMULATION_ONBOARDING_QUOTA_EXCEEDED` response means the daily limit has been reached. Wait until the limit resets at 00:00 UTC before retrying.",
    })
    .input(SimulationOnboardingRequirementsCreateDTOSchema)
    .output(SimulationOnboardingRequirementsDraftDTOSchema),
  postEvalSimulationOnboardingSuite: oc
    .route({
      method: 'POST',
      path: '/eval/simulation/onboarding/suite',
      tags: ['Simulation Suites'],
      summary: 'Generate a simulation suite',
      description:
        'Generate and save a simulation suite from reviewed test requirements, and assign it to an assistant. First draft requirements with `POST /eval/simulation/onboarding/requirements`. The response includes the saved suite, its simulations, and requirement coverage, including any gaps.\n\nRequests can take up to 3 minutes. Set a client timeout of at least 200 seconds.\n\nUse a unique `idempotencyKey` for each suite generation request. Retrying with the same key does not create a duplicate suite:\n- On a timeout or a 5xx (502, 504, 524), retry with the same key. You get the saved suite, a 409 while it is still generating, or a fresh generation if the first one never saved.\n- On a 409 `SIMULATION_ONBOARDING_GENERATION_IN_PROGRESS`, the first request is still generating. Wait `Retry-After` seconds (15) and retry with the same key.\n- On a 409 `SIMULATION_ONBOARDING_IDEMPOTENCY_KEY_REUSED`, the key was used for a different assistant or requirements. Send a new key.\n\nReview the generated simulations and coverage gaps. Revise the suite with `PATCH /eval/simulation/onboarding/suite/{suiteId}`, then run it with `POST /eval/simulation/run`.\n\nEach organization can generate 20 suites per UTC day, shared with the dashboard, and 2 at a time. A retry that returns a saved suite does not count toward these limits. On a 429 `SIMULATION_ONBOARDING_CONCURRENCY_LIMITED`, wait `Retry-After` seconds (30) before retrying. On a 429 `SIMULATION_ONBOARDING_QUOTA_EXCEEDED`, wait until the daily limit resets at 00:00 UTC before retrying.',
    })
    .input(SimulationOnboardingSuiteCreateDTOSchema)
    .output(SimulationOnboardingSuiteViewDTOSchema),
  patchEvalSimulationOnboardingSuiteSuiteId: oc
    .route({
      method: 'PATCH',
      path: '/eval/simulation/onboarding/suite/{suiteId}',
      tags: ['Simulation Suites'],
      summary: 'Edit a generated simulation suite',
      description:
        'Revise a suite created by `POST /eval/simulation/onboarding/suite`. Remove simulations, rewrite scenarios using natural-language instructions, or set `retryFailed` to regenerate scenarios that failed or exceeded generation limits. The response includes the updated suite and requirement coverage.\n\nRequests can take up to 2 minutes.\n\nSend a new `patchKey` for each edit. Replaying an applied key changes nothing and returns the current suite, with `failedEditSimulationIds` listing the simulations that edit could not rewrite, so retry a timeout or a 5xx with the same key. A suite remembers its last 50 keys, so never reuse one.\n\nEach organization can make 60 edits per UTC day, shared with the dashboard. Requests that only remove simulations and replays of applied edits do not count toward this limit. On a 429 `SIMULATION_ONBOARDING_QUOTA_EXCEEDED`, wait until the daily limit resets at 00:00 UTC before retrying.',
    })
    .input(
      type({
        suiteId: type('string'),
        patchKey: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe(
            'A new key for each edit. Replaying an applied key changes nothing and returns the current suite. A suite remembers its last 50 keys, so never reuse one.',
          ),
        'removeSimulationIds?': type('string.uuid[]')
          .and(type('unknown[] <= 100'))
          .describe('Simulations to take out of the suite. They are unlinked, not deleted.'),
        'edits?': type(type(SimulationOnboardingSuiteEditDTOSchema).array())
          .and(type('unknown[] <= 10'))
          .describe(
            'Simulations to rewrite in place, at most one edit per simulation: put every change for a simulation in one instruction.',
          ),
        'retryFailed?': type('boolean').describe(
          'Regenerate the scenarios that failed or did not fit when the suite was generated.',
        ),
      }),
    )
    .output(SimulationOnboardingSuiteViewDTOSchema),
  getEvalSimulation: oc
    .route({
      method: 'GET',
      path: '/eval/simulation',
      tags: ['Simulations'],
      summary: 'List Simulations',
    })
    .input(
      type({
        'idAny?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'standaloneOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'sortOrder?': type("'ASC' | 'DESC'"),
        'sortBy?': type("'createdAt' | 'duration' | 'cost'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 1000'),
        'createdAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(SimulationSchema).array()),
  postEvalSimulation: oc
    .route({
      method: 'POST',
      path: '/eval/simulation',
      tags: ['Simulations'],
      summary: 'Create Simulation',
      successStatus: 201,
    })
    .input(CreateSimulationDTOSchema)
    .output(SimulationSchema),
  getEvalSimulationConcurrency: oc
    .route({
      method: 'GET',
      path: '/eval/simulation/concurrency',
      tags: ['Simulations'],
      summary: 'Get Simulation Concurrency',
    })
    .output(SimulationConcurrencyResponseSchema),
  getEvalSimulationId: oc
    .route({
      method: 'GET',
      path: '/eval/simulation/{id}',
      tags: ['Simulations'],
      summary: 'Get Simulation',
    })
    .input(type({ id: type('string.uuid') }))
    .output(SimulationSchema),
  deleteEvalSimulationId: oc
    .route({
      method: 'DELETE',
      path: '/eval/simulation/{id}',
      tags: ['Simulations'],
      summary: 'Delete Simulation',
    })
    .input(type({ id: type('string.uuid') }))
    .output(SimulationSchema),
  patchEvalSimulationId: oc
    .route({
      method: 'PATCH',
      path: '/eval/simulation/{id}',
      tags: ['Simulations'],
      summary: 'Update Simulation',
    })
    .input(
      type({
        id: type('string.uuid'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
          .describe('This is an optional friendly name for the simulation.'),
        'scenarioId?': type('string.uuid').describe(
          'This is the ID of the scenario to use for this simulation.',
        ),
        'personalityId?': type('string.uuid').describe(
          'This is the ID of the personality to use for this simulation.',
        ),
        'path?': type(
          type('string')
            .and(/\/^[a-zA-Z0-9][a-zA-Z0-9._-]*(?:\/[a-zA-Z0-9][a-zA-Z0-9._-]*){0,2}$\//)
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        )
          .or('null')
          .describe(
            'Optional folder path for organizing simulations.\nSupports up to 3 levels (e.g., "dept/feature/variant").\nSet to null to remove from folder.',
          ),
      }),
    )
    .output(SimulationSchema),
  getReportingInsight: oc
    .route({
      method: 'GET',
      path: '/reporting/insight',
      tags: ['Insight'],
      summary: 'Get Insights',
    })
    .input(
      type({
        'id?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'sortOrder?': type("'ASC' | 'DESC'"),
        'sortBy?': type("'createdAt' | 'duration' | 'cost'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 1000'),
        'createdAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(InsightPaginatedResponseSchema),
  postReportingInsight: oc
    .route({
      method: 'POST',
      path: '/reporting/insight',
      tags: ['Insight'],
      summary: 'Create Insight',
      successStatus: 201,
    })
    .input(
      type(
        type(
          type(type(CreateBarInsightFromCallTableDTOSchema).and({ type: "'bar'" })).or(
            type(CreatePieInsightFromCallTableDTOSchema).and({ type: "'pie'" }),
          ),
        ).or(type(CreateLineInsightFromCallTableDTOSchema).and({ type: "'line'" })),
      ).or(type(CreateTextInsightFromCallTableDTOSchema).and({ type: "'text'" })),
    )
    .output(
      type(
        type(
          type(type(BarInsightSchema).and({ type: "'bar'" })).or(
            type(PieInsightSchema).and({ type: "'pie'" }),
          ),
        ).or(type(LineInsightSchema).and({ type: "'line'" })),
      ).or(type(TextInsightSchema).and({ type: "'text'" })),
    ),
  getReportingInsightId: oc
    .route({
      method: 'GET',
      path: '/reporting/insight/{id}',
      tags: ['Insight'],
      summary: 'Get Insight',
    })
    .input(type({ id: type('string.uuid') }))
    .output(
      type(
        type(
          type(type(BarInsightSchema).and({ type: "'bar'" })).or(
            type(PieInsightSchema).and({ type: "'pie'" }),
          ),
        ).or(type(LineInsightSchema).and({ type: "'line'" })),
      ).or(type(TextInsightSchema).and({ type: "'text'" })),
    ),
  deleteReportingInsightId: oc
    .route({
      method: 'DELETE',
      path: '/reporting/insight/{id}',
      tags: ['Insight'],
      summary: 'Delete Insight',
    })
    .input(type({ id: type('string.uuid') }))
    .output(
      type(
        type(
          type(type(BarInsightSchema).and({ type: "'bar'" })).or(
            type(PieInsightSchema).and({ type: "'pie'" }),
          ),
        ).or(type(LineInsightSchema).and({ type: "'line'" })),
      ).or(type(TextInsightSchema).and({ type: "'text'" })),
    ),
  patchReportingInsightId: oc
    .route({
      method: 'PATCH',
      path: '/reporting/insight/{id}',
      tags: ['Insight'],
      summary: 'Update Insight',
    })
    .input(type({ id: type('string.uuid') }))
    .output(
      type(
        type(
          type(type(BarInsightSchema).and({ type: "'bar'" })).or(
            type(PieInsightSchema).and({ type: "'pie'" }),
          ),
        ).or(type(LineInsightSchema).and({ type: "'line'" })),
      ).or(type(TextInsightSchema).and({ type: "'text'" })),
    ),
  postReportingInsightIdRun: oc
    .route({
      method: 'POST',
      path: '/reporting/insight/{id}/run',
      tags: ['Insight'],
      summary: 'Run Insight',
    })
    .input(
      type({
        id: type('string.uuid'),
        'formatPlan?': InsightRunFormatPlanSchema,
        'timeRangeOverride?': InsightTimeRangeWithStepSchema.describe(
          'This is the optional time range override for the insight.\nIf provided, overrides every field in the insight\'s timeRange.\nIf this is provided with missing fields, defaults will be used, not the insight\'s timeRange.\nstart default - "-7d"\nend default - "now"\nstep default - "day"\nFor Pie and Text Insights, step will be ignored even if provided.',
        ),
        'assistantId?': type('string').describe(
          'Optional runtime assistant scope for dashboards.\nThis is applied to call-table queries without mutating the saved insight.',
        ),
      }),
    )
    .output(InsightRunResponseSchema),
  postReportingInsightPreview: oc
    .route({
      method: 'POST',
      path: '/reporting/insight/preview',
      tags: ['Insight'],
      summary: 'Preview Insight',
    })
    .input(
      type(
        type(
          type(type(CreateBarInsightFromCallTableDTOSchema).and({ type: "'bar'" })).or(
            type(CreatePieInsightFromCallTableDTOSchema).and({ type: "'pie'" }),
          ),
        ).or(type(CreateLineInsightFromCallTableDTOSchema).and({ type: "'line'" })),
      ).or(type(CreateTextInsightFromCallTableDTOSchema).and({ type: "'text'" })),
    )
    .output(InsightRunResponseSchema),
  getReportingBoard: oc
    .route({ method: 'GET', path: '/reporting/board', tags: ['Board'], summary: 'Get Boards' })
    .input(
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'sortOrder?': type("'ASC' | 'DESC'"),
        'sortBy?': type("'createdAt' | 'duration' | 'cost'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 1000'),
        'createdAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(BoardPaginatedResponseSchema),
  postReportingBoard: oc
    .route({
      method: 'POST',
      path: '/reporting/board',
      tags: ['Board'],
      summary: 'Create Board',
      successStatus: 201,
    })
    .input(CreateBoardDTOSchema)
    .output(BoardSchema),
  getReportingBoardDefaultMetricsOverview: oc
    .route({
      method: 'GET',
      path: '/reporting/board/default/metrics-overview',
      tags: ['Board'],
      summary: 'Get Default Metrics Overview Board',
    })
    .output(BoardSchema),
  getReportingBoardId: oc
    .route({ method: 'GET', path: '/reporting/board/{id}', tags: ['Board'], summary: 'Get Board' })
    .input(type({ id: type('string.uuid') }))
    .output(BoardSchema),
  deleteReportingBoardId: oc
    .route({
      method: 'DELETE',
      path: '/reporting/board/{id}',
      tags: ['Board'],
      summary: 'Delete Board',
    })
    .input(type({ id: type('string.uuid') }))
    .output(BoardSchema),
  patchReportingBoardId: oc
    .route({
      method: 'PATCH',
      path: '/reporting/board/{id}',
      tags: ['Board'],
      summary: 'Update Board',
    })
    .input(
      type({
        id: type('string.uuid'),
        'items?': type(type(BoardInsightItemSchema).or(BoardMetricWidgetItemSchema))
          .array()
          .describe(
            'This is the contents of the Board, which is an array of objects defining the type, contents, and position of the widgets on the Board.',
          ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
          .describe('This is the name of the Board.'),
        'layout?': BoardLayoutSchema.describe('This is the layout of the Board.'),
        'timeRangeOverride?': InsightTimeRangeWithStepSchema.describe(
          'This is the timerange override for the board.\nBy default, individual insights have their own timerange.\nThis is a global override for the board which will be passed to all insights on the board.',
        ),
      }),
    )
    .output(BoardSchema),
  getEval: oc
    .route({ method: 'GET', path: '/eval', tags: ['Eval'], summary: 'List Evals' })
    .input(
      type({
        'id?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'sortOrder?': type("'ASC' | 'DESC'"),
        'sortBy?': type("'createdAt' | 'duration' | 'cost'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 1000'),
        'createdAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(EvalPaginatedResponseSchema),
  postEval: oc
    .route({
      method: 'POST',
      path: '/eval',
      tags: ['Eval'],
      summary: 'Create Eval',
      successStatus: 201,
    })
    .input(CreateEvalDTOSchema)
    .output(EvalSchema),
  getEvalId: oc
    .route({ method: 'GET', path: '/eval/{id}', tags: ['Eval'], summary: 'Get Eval' })
    .input(type({ id: type('string.uuid') }))
    .output(EvalSchema),
  deleteEvalId: oc
    .route({ method: 'DELETE', path: '/eval/{id}', tags: ['Eval'], summary: 'Delete Eval' })
    .input(type({ id: type('string.uuid') }))
    .output(EvalSchema),
  patchEvalId: oc
    .route({ method: 'PATCH', path: '/eval/{id}', tags: ['Eval'], summary: 'Update Eval' })
    .input(
      type({
        id: type('string.uuid'),
        'messages?': type(
          type(
            type(
              type(
                type(
                  type(ChatEvalAssistantMessageMockSchema).or(ChatEvalSystemMessageMockSchema),
                ).or(ChatEvalToolResponseMessageMockSchema),
              ).or(ChatEvalToolResponseMessageEvaluationSchema),
            ).or(ChatEvalUserMessageMockSchema),
          ).or(ChatEvalAssistantMessageEvaluationSchema),
        )
          .array()
          .describe(
            "This is the mock conversation that will be used to evaluate the flow of the conversation.\n\nMock Messages are used to simulate the flow of the conversation\n\nEvaluation Messages are used as checkpoints in the flow where the model's response to previous conversation needs to be evaluated to check the content and tool calls",
          ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
          .describe(
            'This is the name of the eval.\nIt helps identify what the eval is checking for.',
          ),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe(
            'This is the description of the eval.\nThis helps describe the eval and its purpose in detail. It will not be used to evaluate the flow of the conversation.',
          ),
        'type?': type("'chat.mockConversation'").describe(
          'This is the type of the eval.\nCurrently it is fixed to `chat.mockConversation`.',
        ),
      }),
    )
    .output(EvalSchema),
  getEvalRunId: oc
    .route({ method: 'GET', path: '/eval/run/{id}', tags: ['Eval'], summary: 'Get Eval Run' })
    .input(type({ id: type('string.uuid') }))
    .output(EvalRunSchema),
  deleteEvalRunId: oc
    .route({ method: 'DELETE', path: '/eval/run/{id}', tags: ['Eval'], summary: 'Delete Eval Run' })
    .input(type({ id: type('string.uuid') }))
    .output(EvalRunSchema),
  getEvalRun: oc
    .route({ method: 'GET', path: '/eval/run', tags: ['Eval'], summary: 'List Eval Runs' })
    .input(
      type({
        'sortBy?': type("'createdAt'"),
        'search?': type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        'id?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 1000'),
        'createdAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'sortOrder?': type("'ASC' | 'DESC'"),
      }),
    )
    .output(EvalRunPaginatedResponseSchema),
  postEvalRun: oc
    .route({
      method: 'POST',
      path: '/eval/run',
      tags: ['Eval'],
      summary: 'Create Eval Run',
      successStatus: 201,
    })
    .input(CreateEvalRunDTOSchema)
    .output(type({})),
  getObservabilityScorecardId: oc
    .route({
      method: 'GET',
      path: '/observability/scorecard/{id}',
      tags: ['Observability/Scorecard'],
      summary: 'Get Scorecard',
    })
    .input(type({ id: type('string') }))
    .output(ScorecardSchema),
  deleteObservabilityScorecardId: oc
    .route({
      method: 'DELETE',
      path: '/observability/scorecard/{id}',
      tags: ['Observability/Scorecard'],
      summary: 'Delete Scorecard',
    })
    .input(type({ id: type('string') }))
    .output(ScorecardSchema),
  patchObservabilityScorecardId: oc
    .route({
      method: 'PATCH',
      path: '/observability/scorecard/{id}',
      tags: ['Observability/Scorecard'],
      summary: 'Update Scorecard',
    })
    .input(
      type({
        id: type('string'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
          .describe(
            'This is the name of the scorecard. It is only for user reference and will not be used for any evaluation.',
          ),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe(
            'This is the description of the scorecard. It is only for user reference and will not be used for any evaluation.',
          ),
        'metrics?': type(ScorecardMetricSchema)
          .array()
          .describe(
            'These are the metrics that will be used to evaluate the scorecard.\nEach metric will have a set of conditions and points that will be used to generate the score.',
          ),
        'assistantIds?': type('string[]').describe(
          "These are the assistant IDs that this scorecard is linked to.\nWhen linked to assistants, this scorecard will be available for evaluation during those assistants' calls.",
        ),
      }),
    )
    .output(ScorecardSchema),
  getObservabilityScorecard: oc
    .route({
      method: 'GET',
      path: '/observability/scorecard',
      tags: ['Observability/Scorecard'],
      summary: 'List Scorecards',
    })
    .input(
      type({
        'id?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'sortOrder?': type("'ASC' | 'DESC'"),
        'sortBy?': type("'createdAt' | 'duration' | 'cost'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 1000'),
        'createdAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(ScorecardPaginatedResponseSchema),
  postObservabilityScorecard: oc
    .route({
      method: 'POST',
      path: '/observability/scorecard',
      tags: ['Observability/Scorecard'],
      summary: 'Create Scorecard',
      successStatus: 201,
    })
    .input(CreateScorecardDTOSchema)
    .output(ScorecardSchema),
  getProviderProviderResourceName: oc
    .route({
      method: 'GET',
      path: '/provider/{provider}/{resourceName}',
      tags: ['Provider Resources'],
      summary: 'List Provider Resources',
      successDescription: 'List of provider resources',
    })
    .input(
      type({
        provider: type("'cartesia' | '11labs'"),
        resourceName: type("'pronunciation-dictionary'"),
        'id?': type('string'),
        'resourceId?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'sortOrder?': type("'ASC' | 'DESC'"),
        'sortBy?': type("'createdAt' | 'duration' | 'cost'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 1000'),
        'createdAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(ProviderResourcePaginatedResponseSchema),
  postProviderProviderResourceName: oc
    .route({
      method: 'POST',
      path: '/provider/{provider}/{resourceName}',
      tags: ['Provider Resources'],
      summary: 'Create Provider Resource',
      successStatus: 201,
      successDescription: 'Successfully created provider resource',
    })
    .input(
      type({
        provider: type("'cartesia' | '11labs'"),
        resourceName: type("'pronunciation-dictionary'"),
      }),
    )
    .output(ProviderResourceSchema),
  getProviderProviderResourceNameId: oc
    .route({
      method: 'GET',
      path: '/provider/{provider}/{resourceName}/{id}',
      tags: ['Provider Resources'],
      summary: 'Get Provider Resource',
      successDescription: 'Successfully retrieved provider resource',
    })
    .input(
      type({
        provider: type("'cartesia' | '11labs'"),
        resourceName: type("'pronunciation-dictionary'"),
        id: type('string.uuid'),
      }),
    )
    .output(ProviderResourceSchema),
  deleteProviderProviderResourceNameId: oc
    .route({
      method: 'DELETE',
      path: '/provider/{provider}/{resourceName}/{id}',
      tags: ['Provider Resources'],
      summary: 'Delete Provider Resource',
    })
    .input(
      type({
        provider: type("'cartesia' | '11labs'"),
        resourceName: type("'pronunciation-dictionary'"),
        id: type('string.uuid'),
      }),
    )
    .output(ProviderResourceSchema),
  patchProviderProviderResourceNameId: oc
    .route({
      method: 'PATCH',
      path: '/provider/{provider}/{resourceName}/{id}',
      tags: ['Provider Resources'],
      summary: 'Update Provider Resource',
    })
    .input(
      type({
        provider: type("'cartesia' | '11labs'"),
        resourceName: type("'pronunciation-dictionary'"),
        id: type('string.uuid'),
      }),
    )
    .output(ProviderResourceSchema),
  postAnalytics: oc
    .route({
      method: 'POST',
      path: '/analytics',
      tags: ['Analytics'],
      summary: 'Create Analytics Queries',
    })
    .input(AnalyticsQueryDTOSchema)
    .output(type(AnalyticsQueryResultSchema).array()),
}
