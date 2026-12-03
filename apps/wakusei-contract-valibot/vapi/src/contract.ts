import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        createdAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(v.array(AssistantSchema)),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(AssistantSchema),
  deleteAssistantId: oc
    .route({
      method: 'DELETE',
      path: '/assistant/{id}',
      tags: ['Assistants'],
      summary: 'Delete Assistant',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(AssistantSchema),
  patchAssistantId: oc
    .route({
      method: 'PATCH',
      path: '/assistant/{id}',
      tags: ['Assistants'],
      summary: 'Update Assistant',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        transcriber: v.optional(
          v.pipe(
            v.union([
              AssemblyAITranscriberSchema,
              AzureSpeechTranscriberSchema,
              CustomTranscriberSchema,
              DeepgramTranscriberSchema,
              ElevenLabsTranscriberSchema,
              GladiaTranscriberSchema,
              GoogleTranscriberSchema,
              SpeechmaticsTranscriberSchema,
              TalkscriberTranscriberSchema,
              OpenAITranscriberSchema,
              CartesiaTranscriberSchema,
              SonioxTranscriberSchema,
              XaiTranscriberSchema,
              Reson8TranscriberSchema,
              VapiTranscriberSchema,
            ]),
            v.description("These are the options for the assistant's transcriber."),
          ),
        ),
        model: v.optional(
          v.pipe(
            v.union([
              AnthropicModelSchema,
              AnthropicBedrockModelSchema,
              AnyscaleModelSchema,
              CerebrasModelSchema,
              CustomLLMModelSchema,
              DeepInfraModelSchema,
              DeepSeekModelSchema,
              GoogleModelSchema,
              GroqModelSchema,
              InflectionAIModelSchema,
              MinimaxLLMModelSchema,
              OpenAIModelSchema,
              OpenRouterModelSchema,
              PerplexityAIModelSchema,
              TogetherAIModelSchema,
              XaiModelSchema,
              VapiModelSchema,
            ]),
            v.description("These are the options for the assistant's LLM."),
          ),
        ),
        voice: v.optional(
          v.pipe(
            v.union([
              AzureVoiceSchema,
              CartesiaVoiceSchema,
              CustomVoiceSchema,
              DeepgramVoiceSchema,
              ElevenLabsVoiceSchema,
              HumeVoiceSchema,
              LMNTVoiceSchema,
              NeuphonicVoiceSchema,
              OpenAIVoiceSchema,
              PlayHTVoiceSchema,
              WellSaidVoiceSchema,
              RimeAIVoiceSchema,
              SmallestAIVoiceSchema,
              VapiVoiceSchema,
              SesameVoiceSchema,
              InworldVoiceSchema,
              MinimaxVoiceSchema,
              XaiVoiceSchema,
              MicrosoftVoiceSchema,
            ]),
            v.description("These are the options for the assistant's voice."),
          ),
        ),
        firstMessage: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This is the first message that the assistant will say. This can also be a URL to a containerized audio file (mp3, wav, etc.).\n\nIf unspecified, assistant will wait for user to speak and use the model to respond once they speak.',
            ),
            v.metadata({ examples: ['Hello! How can I help you today?'] }),
          ),
        ),
        firstMessageInterruptionsEnabled: v.optional(v.optional(v.boolean(), false)),
        firstMessageMode: v.optional(
          v.pipe(
            v.picklist([
              'assistant-speaks-first',
              'assistant-speaks-first-with-model-generated-message',
              'assistant-waits-for-user',
            ]),
            v.description(
              "This is the mode for the first message. Default is 'assistant-speaks-first'.\n\nUse:\n- 'assistant-speaks-first' to have the assistant speak first.\n- 'assistant-waits-for-user' to have the assistant wait for the user to speak first.\n- 'assistant-speaks-first-with-model-generated-message' to have the assistant speak first with a message generated by the model based on the conversation state. (`assistant.model.messages` at call start, `call.messages` at squad transfer points).\n\n@default 'assistant-speaks-first'",
            ),
            v.metadata({ examples: ['assistant-speaks-first'] }),
          ),
        ),
        voicemailDetection: v.optional(
          v.pipe(
            v.union([
              v.literal('off'),
              GoogleVoicemailDetectionPlanSchema,
              OpenAIVoicemailDetectionPlanSchema,
              TwilioVoicemailDetectionPlanSchema,
              VapiVoicemailDetectionPlanSchema,
            ]),
            v.description(
              'These are the settings to configure or disable voicemail detection. Alternatively, voicemail detection can be configured using the model.tools=[VoicemailTool].\nBy default, voicemail detection is disabled.',
            ),
          ),
        ),
        clientMessages: v.optional(
          v.pipe(
            v.union([
              v.literal('conversation-update'),
              v.literal('assistant.speechStarted'),
              v.literal('function-call'),
              v.literal('function-call-result'),
              v.literal('hang'),
              v.literal('language-changed'),
              v.literal('metadata'),
              v.literal('model-output'),
              v.literal('speech-update'),
              v.literal('status-update'),
              v.literal('transcript'),
              v.literal('tool-calls'),
              v.literal('tool-calls-result'),
              v.literal('tool.completed'),
              v.literal('transfer-update'),
              v.literal('user-interrupted'),
              v.literal('voice-input'),
              v.literal('workflow.node.started'),
              v.literal('assistant.started'),
              v.literal('guardrail-event'),
            ]),
            v.description(
              'These are the messages that will be sent to your Client SDKs. Default is conversation-update,function-call,hang,model-output,speech-update,status-update,transfer-update,transcript,tool-calls,user-interrupted,voice-input,workflow.node.started,assistant.started. You can check the shape of the messages in ClientMessage schema.',
            ),
            v.metadata({
              examples: [
                [
                  'conversation-update',
                  'function-call',
                  'hang',
                  'model-output',
                  'speech-update',
                  'status-update',
                  'transfer-update',
                  'transcript',
                  'tool-calls',
                  'user-interrupted',
                  'voice-input',
                  'workflow.node.started',
                  'assistant.started',
                ],
              ],
            }),
          ),
        ),
        serverMessages: v.optional(
          v.pipe(
            v.union([
              v.literal('assistant.started'),
              v.literal('assistant.speechStarted'),
              v.literal('conversation-update'),
              v.literal('end-of-call-report'),
              v.literal('function-call'),
              v.literal('hang'),
              v.literal('language-changed'),
              v.literal('language-change-detected'),
              v.literal('model-output'),
              v.literal('phone-call-control'),
              v.literal('speech-update'),
              v.literal('status-update'),
              v.literal('transcript'),
              v.literal('transcript[transcriptType="final"]'),
              v.literal('tool-calls'),
              v.literal('transfer-destination-request'),
              v.literal('handoff-destination-request'),
              v.literal('transfer-update'),
              v.literal('user-interrupted'),
              v.literal('voice-input'),
              v.literal('chat.created'),
              v.literal('chat.deleted'),
              v.literal('session.created'),
              v.literal('session.updated'),
              v.literal('session.deleted'),
              v.literal('call.deleted'),
              v.literal('call.delete.failed'),
              v.literal('call.artifact.upload'),
            ]),
            v.description(
              'These are the messages that will be sent to your Server URL. Default is conversation-update,end-of-call-report,function-call,hang,speech-update,status-update,tool-calls,transfer-destination-request,handoff-destination-request,user-interrupted,assistant.started. You can check the shape of the messages in ServerMessage schema.',
            ),
            v.metadata({
              examples: [
                [
                  'conversation-update',
                  'end-of-call-report',
                  'function-call',
                  'hang',
                  'speech-update',
                  'status-update',
                  'tool-calls',
                  'transfer-destination-request',
                  'handoff-destination-request',
                  'user-interrupted',
                  'assistant.started',
                ],
              ],
            }),
          ),
        ),
        maxDurationSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(10), v.maxValue(43200)),
            v.description(
              'This is the maximum number of seconds that the call will last. When the call reaches this duration, it will be ended.\n\n@default 600 (10 minutes)',
            ),
            v.metadata({ examples: [600] }),
          ),
        ),
        backgroundSound: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.picklist(['off', 'office', 'white-noise', 'city', 'crowd', 'farm']),
                v.metadata({ examples: ['office'] }),
              ),
              v.pipe(
                v.pipe(v.string(), v.url()),
                v.metadata({ examples: ['https://example.com/my-sound.mp3'] }),
              ),
            ]),
            v.description(
              "This is the background sound in the call. Default for phone calls is 'office' and default for web calls is 'off'.\nBundled sounds: 'office', 'white-noise', 'city', 'crowd' and 'farm'. GPT Live assistants don't play 'office'.\nYou can also provide a custom sound by providing a URL to an audio file.",
            ),
          ),
        ),
        modelOutputInMessagesEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "This determines whether the model's output is used in conversation history rather than the transcription of assistant's speech.\n\n@default false",
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        transportConfigurations: v.optional(
          v.pipe(
            v.array(v.union([TransportConfigurationTwilioSchema])),
            v.description(
              "These are the configurations to be passed to the transport providers of assistant's calls, like Twilio. You can store multiple configurations for different transport providers. For a call, only the configuration matching the call transport provider is used.",
            ),
          ),
        ),
        observabilityPlan: v.optional(
          v.pipe(
            v.union([LangfuseObservabilityPlanSchema]),
            v.description(
              "This is the plan for observability of assistant's calls.\n\nCurrently, only Langfuse is supported.",
            ),
          ),
        ),
        credentials: v.optional(
          v.pipe(
            v.array(
              v.union([
                v.intersect([
                  CreateAnthropicCredentialDTOSchema,
                  v.object({ provider: v.literal('anthropic') }),
                ]),
                v.intersect([
                  CreateAnthropicBedrockCredentialDTOSchema,
                  v.object({ provider: v.literal('anthropic-bedrock') }),
                ]),
                v.intersect([
                  CreateAnyscaleCredentialDTOSchema,
                  v.object({ provider: v.literal('anyscale') }),
                ]),
                v.intersect([
                  CreateAssemblyAICredentialDTOSchema,
                  v.object({ provider: v.literal('assembly-ai') }),
                ]),
                v.intersect([
                  CreateAzureCredentialDTOSchema,
                  v.object({ provider: v.literal('azure') }),
                ]),
                v.intersect([
                  CreateAzureOpenAICredentialDTOSchema,
                  v.object({ provider: v.literal('azure-openai') }),
                ]),
                v.intersect([
                  CreateByoSipTrunkCredentialDTOSchema,
                  v.object({ provider: v.literal('byo-sip-trunk') }),
                ]),
                v.intersect([
                  CreateCartesiaCredentialDTOSchema,
                  v.object({ provider: v.literal('cartesia') }),
                ]),
                v.intersect([
                  CreateCerebrasCredentialDTOSchema,
                  v.object({ provider: v.literal('cerebras') }),
                ]),
                v.intersect([
                  CreateCloudflareCredentialDTOSchema,
                  v.object({ provider: v.literal('cloudflare') }),
                ]),
                v.intersect([
                  CreateCustomLLMCredentialDTOSchema,
                  v.object({ provider: v.literal('custom-llm') }),
                ]),
                v.intersect([
                  CreateDeepgramCredentialDTOSchema,
                  v.object({ provider: v.literal('deepgram') }),
                ]),
                v.intersect([
                  CreateDeepInfraCredentialDTOSchema,
                  v.object({ provider: v.literal('deepinfra') }),
                ]),
                v.intersect([
                  CreateDeepSeekCredentialDTOSchema,
                  v.object({ provider: v.literal('deep-seek') }),
                ]),
                v.intersect([
                  CreateElevenLabsCredentialDTOSchema,
                  v.object({ provider: v.literal('11labs') }),
                ]),
                v.intersect([
                  CreateGcpCredentialDTOSchema,
                  v.object({ provider: v.literal('gcp') }),
                ]),
                v.intersect([
                  CreateGladiaCredentialDTOSchema,
                  v.object({ provider: v.literal('gladia') }),
                ]),
                v.intersect([
                  CreateGoHighLevelCredentialDTOSchema,
                  v.object({ provider: v.literal('gohighlevel') }),
                ]),
                v.intersect([
                  CreateGoogleCredentialDTOSchema,
                  v.object({ provider: v.literal('google') }),
                ]),
                v.intersect([
                  CreateGroqCredentialDTOSchema,
                  v.object({ provider: v.literal('groq') }),
                ]),
                v.intersect([
                  CreateHumeCredentialDTOSchema,
                  v.object({ provider: v.literal('hume') }),
                ]),
                v.intersect([
                  CreateInflectionAICredentialDTOSchema,
                  v.object({ provider: v.literal('inflection-ai') }),
                ]),
                v.intersect([
                  CreateLangfuseCredentialDTOSchema,
                  v.object({ provider: v.literal('langfuse') }),
                ]),
                v.intersect([
                  CreateLmntCredentialDTOSchema,
                  v.object({ provider: v.literal('lmnt') }),
                ]),
                v.intersect([
                  CreateMakeCredentialDTOSchema,
                  v.object({ provider: v.literal('make') }),
                ]),
                v.intersect([
                  CreateMistralCredentialDTOSchema,
                  v.object({ provider: v.literal('mistral') }),
                ]),
                v.intersect([
                  CreateNeuphonicCredentialDTOSchema,
                  v.object({ provider: v.literal('neuphonic') }),
                ]),
                v.intersect([
                  CreateOpenAICredentialDTOSchema,
                  v.object({ provider: v.literal('openai') }),
                ]),
                v.intersect([
                  CreateOpenRouterCredentialDTOSchema,
                  v.object({ provider: v.literal('openrouter') }),
                ]),
                v.intersect([
                  CreatePerplexityAICredentialDTOSchema,
                  v.object({ provider: v.literal('perplexity-ai') }),
                ]),
                v.intersect([
                  CreatePlayHTCredentialDTOSchema,
                  v.object({ provider: v.literal('playht') }),
                ]),
                v.intersect([
                  CreateRimeAICredentialDTOSchema,
                  v.object({ provider: v.literal('rime-ai') }),
                ]),
                v.intersect([
                  CreateRunpodCredentialDTOSchema,
                  v.object({ provider: v.literal('runpod') }),
                ]),
                v.intersect([CreateS3CredentialDTOSchema, v.object({ provider: v.literal('s3') })]),
                v.intersect([
                  CreateS3CompatibleCredentialDTOSchema,
                  v.object({ provider: v.literal('s3-compatible') }),
                ]),
                v.intersect([
                  CreateSmallestAICredentialDTOSchema,
                  v.object({ provider: v.literal('smallest-ai') }),
                ]),
                v.intersect([
                  CreateSpeechmaticsCredentialDTOSchema,
                  v.object({ provider: v.literal('speechmatics') }),
                ]),
                v.intersect([
                  CreateSonioxCredentialDTOSchema,
                  v.object({ provider: v.literal('soniox') }),
                ]),
                v.intersect([
                  CreateReson8CredentialDTOSchema,
                  v.object({ provider: v.literal('reson8') }),
                ]),
                v.intersect([
                  CreateSupabaseCredentialDTOSchema,
                  v.object({ provider: v.literal('supabase') }),
                ]),
                v.intersect([
                  CreateTavusCredentialDTOSchema,
                  v.object({ provider: v.literal('tavus') }),
                ]),
                v.intersect([
                  CreateTogetherAICredentialDTOSchema,
                  v.object({ provider: v.literal('together-ai') }),
                ]),
                v.intersect([
                  CreateTwilioCredentialDTOSchema,
                  v.object({ provider: v.literal('twilio') }),
                ]),
                v.intersect([
                  CreateVonageCredentialDTOSchema,
                  v.object({ provider: v.literal('vonage') }),
                ]),
                v.intersect([
                  CreateWebhookCredentialDTOSchema,
                  v.object({ provider: v.literal('webhook') }),
                ]),
                v.intersect([
                  CreateCustomCredentialDTOSchema,
                  v.object({ provider: v.literal('custom-credential') }),
                ]),
                v.intersect([
                  CreateXAiCredentialDTOSchema,
                  v.object({ provider: v.literal('xai') }),
                ]),
                v.intersect([
                  CreateMicrosoftCredentialDTOSchema,
                  v.object({ provider: v.literal('microsoft') }),
                ]),
                v.intersect([
                  CreateGoogleCalendarOAuth2ClientCredentialDTOSchema,
                  v.object({ provider: v.literal('google.calendar.oauth2-client') }),
                ]),
                v.intersect([
                  CreateGoogleCalendarOAuth2AuthorizationCredentialDTOSchema,
                  v.object({ provider: v.literal('google.calendar.oauth2-authorization') }),
                ]),
                v.intersect([
                  CreateGoogleSheetsOAuth2AuthorizationCredentialDTOSchema,
                  v.object({ provider: v.literal('google.sheets.oauth2-authorization') }),
                ]),
                v.intersect([
                  CreateSlackOAuth2AuthorizationCredentialDTOSchema,
                  v.object({ provider: v.literal('slack.oauth2-authorization') }),
                ]),
                v.intersect([
                  CreateGoHighLevelMCPCredentialDTOSchema,
                  v.object({ provider: v.literal('ghl.oauth2-authorization') }),
                ]),
                v.intersect([
                  CreateInworldCredentialDTOSchema,
                  v.object({ provider: v.literal('inworld') }),
                ]),
                v.intersect([
                  CreateMinimaxCredentialDTOSchema,
                  v.object({ provider: v.literal('minimax') }),
                ]),
                v.intersect([
                  CreateWellSaidCredentialDTOSchema,
                  v.object({ provider: v.literal('wellsaid') }),
                ]),
                v.intersect([
                  CreateEmailCredentialDTOSchema,
                  v.object({ provider: v.literal('email') }),
                ]),
                v.intersect([
                  CreateSlackWebhookCredentialDTOSchema,
                  v.object({ provider: v.literal('slack-webhook') }),
                ]),
              ]),
            ),
            v.description(
              'These are dynamic credentials that will be used for the assistant calls. By default, all the credentials are available for use in the call but you can supplement an additional credentials using this. Dynamic credentials override existing credentials.',
            ),
          ),
        ),
        hooks: v.optional(
          v.pipe(
            v.array(
              v.union([
                CallHookCallEndingSchema,
                CallHookAssistantSpeechInterruptedSchema,
                CallHookCustomerSpeechInterruptedSchema,
                CallHookCustomerSpeechTimeoutSchema,
                SessionCreatedHookSchema,
              ]),
            ),
            v.description('This is a set of actions that will be performed on certain events.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(40)),
            v.description(
              'This is the name of the assistant.\n\nThis is required when you want to transfer between assistants in a call.',
            ),
          ),
        ),
        voicemailMessage: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1000)),
            v.description(
              'This is the message that the assistant will say if the call is forwarded to voicemail.\n\nIf unspecified, it will hang up.',
            ),
          ),
        ),
        endCallMessage: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1000)),
            v.description(
              'This is the message that the assistant will say if it ends the call.\n\nIf unspecified, it will hang up without saying anything.',
            ),
          ),
        ),
        endCallPhrases: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(140))),
            v.description(
              'This list contains phrases that, if spoken by the assistant, will trigger the call to be hung up. Case insensitive.',
            ),
          ),
        ),
        compliancePlan: v.optional(CompliancePlanSchema),
        metadata: v.optional(
          v.pipe(
            v.object({}),
            v.description('This is for metadata you want to store on the assistant.'),
          ),
        ),
        backgroundSpeechDenoisingPlan: v.optional(
          v.pipe(
            BackgroundSpeechDenoisingPlanSchema,
            v.description(
              'This enables filtering of noise and background speech while the user is talking.\n\nFeatures:\n- Smart denoising using Krisp\n- Fourier denoising\n\nSmart denoising can be combined with or used independently of Fourier denoising.\n\nOrder of precedence:\n- Smart denoising\n- Fourier denoising',
            ),
          ),
        ),
        analysisPlan: v.optional(
          v.pipe(
            AnalysisPlanSchema,
            v.description(
              "This is the plan for analysis of assistant's calls. Stored in `call.analysis`.",
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        artifactPlan: v.optional(
          v.pipe(
            ArtifactPlanSchema,
            v.description(
              "This is the plan for artifacts generated during assistant's calls. Stored in `call.artifact`.",
            ),
          ),
        ),
        startSpeakingPlan: v.optional(
          v.pipe(
            StartSpeakingPlanSchema,
            v.description(
              "This is the plan for when the assistant should start talking.\n\nYou should configure this if you're running into these issues:\n- The assistant is too slow to start talking after the customer is done speaking.\n- The assistant is too fast to start talking after the customer is done speaking.\n- The assistant is so fast that it's actually interrupting the customer.",
            ),
          ),
        ),
        stopSpeakingPlan: v.optional(
          v.pipe(
            StopSpeakingPlanSchema,
            v.description(
              "This is the plan for when assistant should stop talking on customer interruption.\n\nYou should configure this if you're running into these issues:\n- The assistant is too slow to recognize customer's interruption.\n- The assistant is too fast to recognize customer's interruption.\n- The assistant is getting interrupted by phrases that are just acknowledgments.\n- The assistant is getting interrupted by background noises.\n- The assistant is not properly stopping -- it starts talking right after getting interrupted.",
            ),
          ),
        ),
        monitorPlan: v.optional(
          v.pipe(
            MonitorPlanSchema,
            v.description(
              "This is the plan for real-time monitoring of the assistant's calls.\n\nUsage:\n- To enable live listening of the assistant's calls, set `monitorPlan.listenEnabled` to `true`.\n- To enable live control of the assistant's calls, set `monitorPlan.controlEnabled` to `true`.\n- To attach monitors to the assistant, set `monitorPlan.monitorIds` to the set of monitor ids.",
            ),
          ),
        ),
        credentialIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'These are the credentials that will be used for the assistant calls. By default, all the credentials are available for use in the call but you can provide a subset using this.',
            ),
          ),
        ),
        server: v.optional(
          v.pipe(
            ServerSchema,
            v.description(
              'This is where Vapi will send webhooks. You can find all webhooks available along with their shape in ServerMessage schema.\n\nThe order of precedence is:\n\n1. assistant.server.url\n2. phoneNumber.serverUrl\n3. org.serverUrl',
            ),
          ),
        ),
        keypadInputPlan: v.optional(KeypadInputPlanSchema),
      }),
    )
    .output(AssistantSaveResponseSchema),
  getSquad: oc
    .route({ method: 'GET', path: '/squad', tags: ['Squads'], summary: 'List Squads' })
    .input(
      v.object({
        idAny: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        createdAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(v.array(SquadSchema)),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(SquadSchema),
  deleteSquadId: oc
    .route({ method: 'DELETE', path: '/squad/{id}', tags: ['Squads'], summary: 'Delete Squad' })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(SquadSchema),
  patchSquadId: oc
    .route({ method: 'PATCH', path: '/squad/{id}', tags: ['Squads'], summary: 'Update Squad' })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('This is the name of the squad.'))),
        members: v.pipe(
          v.array(SquadMemberDTOSchema),
          v.description(
            'This is the list of assistants that make up the squad.\n\nThe call will start with the first assistant in the list.',
          ),
        ),
        membersOverrides: v.optional(
          v.pipe(
            AssistantOverridesSchema,
            v.description(
              "This can be used to override all the assistants' settings and provide values for their template variables.\n\nBoth `membersOverrides` and `members[n].assistantOverrides` can be used together. First, `members[n].assistantOverrides` is applied. Then, `membersOverrides` is applied as a global override.",
            ),
          ),
        ),
      }),
    )
    .output(SquadSchema),
  getCall: oc
    .route({ method: 'GET', path: '/call', tags: ['Calls'], summary: 'List Calls' })
    .input(
      v.object({
        id: v.optional(v.string()),
        assistantId: v.optional(v.string()),
        phoneNumberId: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        createdAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(v.array(CallSchema)),
  postCall: oc
    .route({
      method: 'POST',
      path: '/call',
      tags: ['Calls'],
      summary: 'Create Call',
      successStatus: 201,
    })
    .input(CreateCallDTOSchema)
    .output(v.union([CallSchema, CallBatchResponseSchema])),
  getCallId: oc
    .route({ method: 'GET', path: '/call/{id}', tags: ['Calls'], summary: 'Get Call' })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(CallSchema),
  deleteCallId: oc
    .route({ method: 'DELETE', path: '/call/{id}', tags: ['Calls'], summary: 'Delete Call' })
    .input(DeleteCallDTOSchema)
    .output(CallSchema),
  patchCallId: oc
    .route({ method: 'PATCH', path: '/call/{id}', tags: ['Calls'], summary: 'Update Call' })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(40)),
            v.description('This is the name of the call. This is just for your own reference.'),
          ),
        ),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getCallIdStereoRecording: oc
    .route({
      method: 'GET',
      path: '/call/{id}/stereo-recording',
      tags: ['Calls'],
      summary: 'Download Call Stereo Recording',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getCallIdVideoRecording: oc
    .route({
      method: 'GET',
      path: '/call/{id}/video-recording',
      tags: ['Calls'],
      summary: 'Download Call Video Recording',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getCallIdCustomerRecording: oc
    .route({
      method: 'GET',
      path: '/call/{id}/customer-recording',
      tags: ['Calls'],
      summary: 'Download Call Customer Recording',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getCallIdAssistantRecording: oc
    .route({
      method: 'GET',
      path: '/call/{id}/assistant-recording',
      tags: ['Calls'],
      summary: 'Download Call Assistant Recording',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getCallIdPcap: oc
    .route({
      method: 'GET',
      path: '/call/{id}/pcap',
      tags: ['Calls'],
      summary: 'Download Call Packet Capture (pcap)',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getCallIdCallLogs: oc
    .route({
      method: 'GET',
      path: '/call/{id}/call-logs',
      tags: ['Calls'],
      summary: 'Download Call Logs',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getChat: oc
    .route({ method: 'GET', path: '/chat', tags: ['Chats'], summary: 'List Chats' })
    .input(
      v.object({
        id: v.optional(v.string()),
        assistantId: v.optional(v.string()),
        assistantIdAny: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['assistant-1,assistant-2,assistant-3'] })),
        ),
        squadId: v.optional(v.string()),
        sessionId: v.optional(v.string()),
        previousChatId: v.optional(v.string()),
        idAny: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
        ),
        sortOrder: v.optional(v.picklist(['ASC', 'DESC'])),
        sortBy: v.optional(v.picklist(['createdAt', 'duration', 'cost'])),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        createdAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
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
    .output(v.union([ChatSchema, CreateChatStreamResponseSchema])),
  getChatId: oc
    .route({ method: 'GET', path: '/chat/{id}', tags: ['Chats'], summary: 'Get Chat' })
    .input(v.object({ id: v.string() }))
    .output(ChatSchema),
  deleteChatId: oc
    .route({ method: 'DELETE', path: '/chat/{id}', tags: ['Chats'], summary: 'Delete Chat' })
    .input(v.object({ id: v.string() }))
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
      v.union([
        ResponseObjectSchema,
        ResponseTextDeltaEventSchema,
        ResponseTextDoneEventSchema,
        ResponseCompletedEventSchema,
        ResponseErrorEventSchema,
      ]),
    ),
  getCampaign: oc
    .route({ method: 'GET', path: '/campaign', tags: ['Campaigns'], summary: 'List Campaigns' })
    .input(
      v.object({
        id: v.optional(v.string()),
        status: v.optional(
          v.picklist(['scheduled', 'in-progress', 'ended', 'cancelled', 'archived']),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
        ),
        sortOrder: v.optional(v.picklist(['ASC', 'DESC'])),
        sortBy: v.optional(v.picklist(['createdAt', 'duration', 'cost'])),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        createdAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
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
      v.object({
        id: v.optional(v.string()),
        status: v.optional(
          v.picklist(['scheduled', 'in-progress', 'ended', 'cancelled', 'archived']),
        ),
        includeCounters: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
        ),
        sortOrder: v.optional(v.picklist(['ASC', 'DESC'])),
        sortBy: v.optional(v.picklist(['createdAt', 'duration', 'cost'])),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        createdAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        includeCounters: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(CampaignSchema),
  patchV2CampaignId: oc
    .route({
      method: 'PATCH',
      path: '/v2/campaign/{id}',
      tags: ['Campaigns'],
      summary: 'Update Campaign',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('This is the name of the campaign. This is just for your own reference.'),
          ),
        ),
        assistantId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This is the assistant ID that will be used for the campaign calls.\nCan only be updated if campaign is not in progress or has ended.',
            ),
          ),
        ),
        workflowId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This is the workflow ID that will be used for the campaign calls.\nCan only be updated if campaign is not in progress or has ended.',
            ),
          ),
        ),
        squadId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This is the squad ID that will be used for the campaign calls.\nCan only be updated if campaign is not in progress or has ended.',
            ),
          ),
        ),
        phoneNumberId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This is the phone number ID that will be used for the campaign calls.\nCan only be updated if campaign is not in progress or has ended.\nNote: `phoneNumberId` and `dialPlan` are mutually exclusive.',
            ),
          ),
        ),
        dialPlan: v.optional(
          v.pipe(
            v.array(DialPlanEntrySchema),
            v.description(
              'This is a list of dial entries, each specifying a phone number and the customers to call using that number. Can only be updated if campaign is not in progress or has ended. Note: phoneNumberId and dialPlan are mutually exclusive.',
            ),
          ),
        ),
        schedulePlan: v.optional(
          v.pipe(
            SchedulePlanSchema,
            v.description(
              'This is the schedule plan for the campaign.\nCan only be updated if campaign is not in progress or has ended.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['ended', 'cancelled']),
            v.description(
              "Set to 'cancelled' to stop the campaign ('ended' is a V1 alias). Scheduled\ncalls are deleted; in-progress calls are allowed to finish.",
            ),
          ),
        ),
      }),
    )
    .output(CampaignSchema),
  getCampaignId: oc
    .route({ method: 'GET', path: '/campaign/{id}', tags: ['Campaigns'], summary: 'Get Campaign' })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(CampaignSchema),
  deleteCampaignId: oc
    .route({
      method: 'DELETE',
      path: '/campaign/{id}',
      tags: ['Campaigns'],
      summary: 'Delete Campaign',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(CampaignSchema),
  patchCampaignId: oc
    .route({
      method: 'PATCH',
      path: '/campaign/{id}',
      tags: ['Campaigns'],
      summary: 'Update Campaign',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('This is the name of the campaign. This is just for your own reference.'),
          ),
        ),
        assistantId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This is the assistant ID that will be used for the campaign calls.\nCan only be updated if campaign is not in progress or has ended.',
            ),
          ),
        ),
        workflowId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This is the workflow ID that will be used for the campaign calls.\nCan only be updated if campaign is not in progress or has ended.',
            ),
          ),
        ),
        squadId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This is the squad ID that will be used for the campaign calls.\nCan only be updated if campaign is not in progress or has ended.',
            ),
          ),
        ),
        phoneNumberId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This is the phone number ID that will be used for the campaign calls.\nCan only be updated if campaign is not in progress or has ended.\nNote: `phoneNumberId` and `dialPlan` are mutually exclusive.',
            ),
          ),
        ),
        dialPlan: v.optional(
          v.pipe(
            v.array(DialPlanEntrySchema),
            v.description(
              'This is a list of dial entries, each specifying a phone number and the customers to call using that number. Can only be updated if campaign is not in progress or has ended. Note: phoneNumberId and dialPlan are mutually exclusive.',
            ),
          ),
        ),
        schedulePlan: v.optional(
          v.pipe(
            SchedulePlanSchema,
            v.description(
              'This is the schedule plan for the campaign.\nCan only be updated if campaign is not in progress or has ended.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['ended', 'cancelled']),
            v.description(
              "Set to 'cancelled' to stop the campaign ('ended' is a V1 alias). Scheduled\ncalls are deleted; in-progress calls are allowed to finish.",
            ),
          ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'contact.pending',
                'contact.dispatched',
                'contact.completed',
                'contact.failed',
                'contact.skipped',
                'contact.predial-failed',
              ]),
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        sortBy: v.optional(v.picklist(['position', 'status'])),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
        ),
      }),
    )
    .output(CampaignContactPaginatedResponseSchema),
  getSession: oc
    .route({ method: 'GET', path: '/session', tags: ['Sessions'], summary: 'List Sessions' })
    .input(
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.pipe(v.string(), v.maxCodePoints(40))),
        assistantId: v.optional(v.string()),
        assistantIdAny: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['assistant-1,assistant-2,assistant-3'] })),
        ),
        squadId: v.optional(v.string()),
        workflowId: v.optional(v.string()),
        numberE164CheckEnabled: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        extension: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(10)), v.metadata({ examples: [null] })),
        ),
        assistantOverrides: v.optional(v.any()),
        squadOverrides: v.optional(v.any()),
        number: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(40))),
        sipUri: v.optional(v.string()),
        email: v.optional(v.pipe(v.string(), v.maxCodePoints(40))),
        externalId: v.optional(v.pipe(v.string(), v.maxCodePoints(40))),
        customerNumberAny: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['+1234567890,+0987654321'] })),
        ),
        idAny: v.optional(v.string()),
        phoneNumberId: v.optional(v.string()),
        phoneNumberIdAny: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
        ),
        sortOrder: v.optional(v.picklist(['ASC', 'DESC'])),
        sortBy: v.optional(v.picklist(['createdAt', 'duration', 'cost'])),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        createdAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(SessionSchema),
  deleteSessionId: oc
    .route({
      method: 'DELETE',
      path: '/session/{id}',
      tags: ['Sessions'],
      summary: 'Delete Session',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(SessionSchema),
  patchSessionId: oc
    .route({
      method: 'PATCH',
      path: '/session/{id}',
      tags: ['Sessions'],
      summary: 'Update Session',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(40)),
            v.description('This is the new name for the session. Maximum length is 40 characters.'),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['active', 'completed']),
            v.description('This is the new status for the session.'),
          ),
        ),
        expirationSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(60), v.maxValue(2592000)),
            v.description(
              'Session expiration time in seconds. Defaults to 24 hours (86400 seconds) if not set.',
            ),
            v.metadata({ examples: [86400] }),
          ),
        ),
        messages: v.optional(
          v.pipe(
            v.array(
              v.union([
                SystemMessageSchema,
                UserMessageSchema,
                AssistantMessageSchema,
                ToolMessageSchema,
                DeveloperMessageSchema,
              ]),
            ),
            v.description('This is the updated array of chat messages.'),
          ),
        ),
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
      v.object({
        assistantId: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
        limit: v.optional(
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
        ),
        sortOrder: v.optional(v.picklist(['ASC', 'DESC'])),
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
    .input(v.object({ assistantId: v.string() }))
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
      v.object({
        assistantId: v.string(),
        from: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        to: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        bucket: v.optional(v.picklist(['hour', 'day'])),
        structuredOutputIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.any()),
            v.maxLength(5),
          ),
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
    .input(v.object({ id: v.string() }))
    .output(TrafficAllocationSchema),
  getPhoneNumber: oc
    .route({
      method: 'GET',
      path: '/phone-number',
      tags: ['Phone Numbers'],
      summary: 'List Phone Numbers',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        createdAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(
      v.array(
        v.union([
          v.intersect([
            ByoPhoneNumberSchema,
            v.object({ provider: v.literal('byo-phone-number') }),
          ]),
          v.intersect([TwilioPhoneNumberSchema, v.object({ provider: v.literal('twilio') })]),
          v.intersect([VonagePhoneNumberSchema, v.object({ provider: v.literal('vonage') })]),
          v.intersect([VapiPhoneNumberSchema, v.object({ provider: v.literal('vapi') })]),
          v.intersect([TelnyxPhoneNumberSchema, v.object({ provider: v.literal('telnyx') })]),
        ]),
      ),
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
      v.union([
        v.intersect([
          CreateByoPhoneNumberDTOSchema,
          v.object({ provider: v.literal('byo-phone-number') }),
        ]),
        v.intersect([
          CreateTwilioPhoneNumberDTOSchema,
          v.object({ provider: v.literal('twilio') }),
        ]),
        v.intersect([
          CreateVonagePhoneNumberDTOSchema,
          v.object({ provider: v.literal('vonage') }),
        ]),
        v.intersect([CreateVapiPhoneNumberDTOSchema, v.object({ provider: v.literal('vapi') })]),
        v.intersect([
          CreateTelnyxPhoneNumberDTOSchema,
          v.object({ provider: v.literal('telnyx') }),
        ]),
      ]),
    )
    .output(
      v.union([
        v.intersect([ByoPhoneNumberSchema, v.object({ provider: v.literal('byo-phone-number') })]),
        v.intersect([TwilioPhoneNumberSchema, v.object({ provider: v.literal('twilio') })]),
        v.intersect([VonagePhoneNumberSchema, v.object({ provider: v.literal('vonage') })]),
        v.intersect([VapiPhoneNumberSchema, v.object({ provider: v.literal('vapi') })]),
        v.intersect([TelnyxPhoneNumberSchema, v.object({ provider: v.literal('telnyx') })]),
      ]),
    ),
  getV2PhoneNumber: oc
    .route({
      method: 'GET',
      path: '/v2/phone-number',
      tags: ['Phone Numbers'],
      summary: 'List Phone Numbers',
    })
    .input(
      v.object({
        search: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
        ),
        sortOrder: v.optional(v.picklist(['ASC', 'DESC'])),
        sortBy: v.optional(v.picklist(['createdAt', 'duration', 'cost'])),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        createdAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.union([
        v.intersect([ByoPhoneNumberSchema, v.object({ provider: v.literal('byo-phone-number') })]),
        v.intersect([TwilioPhoneNumberSchema, v.object({ provider: v.literal('twilio') })]),
        v.intersect([VonagePhoneNumberSchema, v.object({ provider: v.literal('vonage') })]),
        v.intersect([VapiPhoneNumberSchema, v.object({ provider: v.literal('vapi') })]),
        v.intersect([TelnyxPhoneNumberSchema, v.object({ provider: v.literal('telnyx') })]),
      ]),
    ),
  deletePhoneNumberId: oc
    .route({
      method: 'DELETE',
      path: '/phone-number/{id}',
      tags: ['Phone Numbers'],
      summary: 'Delete Phone Number',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.union([
        v.intersect([ByoPhoneNumberSchema, v.object({ provider: v.literal('byo-phone-number') })]),
        v.intersect([TwilioPhoneNumberSchema, v.object({ provider: v.literal('twilio') })]),
        v.intersect([VonagePhoneNumberSchema, v.object({ provider: v.literal('vonage') })]),
        v.intersect([VapiPhoneNumberSchema, v.object({ provider: v.literal('vapi') })]),
        v.intersect([TelnyxPhoneNumberSchema, v.object({ provider: v.literal('telnyx') })]),
      ]),
    ),
  patchPhoneNumberId: oc
    .route({
      method: 'PATCH',
      path: '/phone-number/{id}',
      tags: ['Phone Numbers'],
      summary: 'Update Phone Number',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.union([
        v.intersect([ByoPhoneNumberSchema, v.object({ provider: v.literal('byo-phone-number') })]),
        v.intersect([TwilioPhoneNumberSchema, v.object({ provider: v.literal('twilio') })]),
        v.intersect([VonagePhoneNumberSchema, v.object({ provider: v.literal('vonage') })]),
        v.intersect([VapiPhoneNumberSchema, v.object({ provider: v.literal('vapi') })]),
        v.intersect([TelnyxPhoneNumberSchema, v.object({ provider: v.literal('telnyx') })]),
      ]),
    ),
  getTool: oc
    .route({ method: 'GET', path: '/tool', tags: ['Tools'], summary: 'List Tools' })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        createdAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(
      v.array(
        v.union([
          v.intersect([ApiRequestToolSchema, v.object({ type: v.literal('apiRequest') })]),
          v.intersect([CodeToolSchema, v.object({ type: v.literal('code') })]),
          v.intersect([DtmfToolSchema, v.object({ type: v.literal('dtmf') })]),
          v.intersect([EndCallToolSchema, v.object({ type: v.literal('endCall') })]),
          v.intersect([FunctionToolSchema, v.object({ type: v.literal('function') })]),
          v.intersect([KnowledgeBaseToolSchema, v.object({ type: v.literal('knowledgeBase') })]),
          v.intersect([GhlToolSchema, v.object({ type: v.literal('GhlTool') })]),
          v.intersect([TransferCallToolSchema, v.object({ type: v.literal('transferCall') })]),
          v.intersect([HandoffToolSchema, v.object({ type: v.literal('handoff') })]),
          v.intersect([BashToolSchema, v.object({ type: v.literal('bash') })]),
          v.intersect([ComputerToolSchema, v.object({ type: v.literal('computer') })]),
          v.intersect([TextEditorToolSchema, v.object({ type: v.literal('textEditor') })]),
          v.intersect([QueryToolSchema, v.object({ type: v.literal('query') })]),
          v.intersect([
            GoogleCalendarCreateEventToolSchema,
            v.object({ type: v.literal('google.calendar.event.create') }),
          ]),
          v.intersect([
            GoogleSheetsRowAppendToolSchema,
            v.object({ type: v.literal('google.sheets.row.append') }),
          ]),
          v.intersect([
            GoogleCalendarCheckAvailabilityToolSchema,
            v.object({ type: v.literal('google.calendar.availability.check') }),
          ]),
          v.intersect([
            SlackSendMessageToolSchema,
            v.object({ type: v.literal('slack.message.send') }),
          ]),
          v.intersect([SmsToolSchema, v.object({ type: v.literal('sms') })]),
          v.intersect([McpToolSchema, v.object({ type: v.literal('mcp') })]),
          v.intersect([
            GoHighLevelCalendarAvailabilityToolSchema,
            v.object({ type: v.literal('gohighlevel.calendar.availability.check') }),
          ]),
          v.intersect([
            GoHighLevelCalendarEventCreateToolSchema,
            v.object({ type: v.literal('gohighlevel.calendar.event.create') }),
          ]),
          v.intersect([
            GoHighLevelContactCreateToolSchema,
            v.object({ type: v.literal('gohighlevel.contact.create') }),
          ]),
          v.intersect([
            GoHighLevelContactGetToolSchema,
            v.object({ type: v.literal('gohighlevel.contact.get') }),
          ]),
          v.intersect([SipRequestToolSchema, v.object({ type: v.literal('sipRequest') })]),
          v.intersect([VoicemailToolSchema, v.object({ type: v.literal('voicemail') })]),
        ]),
      ),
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
      v.union([
        v.intersect([CreateApiRequestToolDTOSchema, v.object({ type: v.literal('apiRequest') })]),
        v.intersect([CreateCodeToolDTOSchema, v.object({ type: v.literal('CreateCodeToolDTO') })]),
        v.intersect([CreateDtmfToolDTOSchema, v.object({ type: v.literal('dtmf') })]),
        v.intersect([CreateEndCallToolDTOSchema, v.object({ type: v.literal('endCall') })]),
        v.intersect([CreateFunctionToolDTOSchema, v.object({ type: v.literal('function') })]),
        v.intersect([
          CreateTransferCallToolDTOSchema,
          v.object({ type: v.literal('transferCall') }),
        ]),
        v.intersect([CreateHandoffToolDTOSchema, v.object({ type: v.literal('handoff') })]),
        v.intersect([CreateBashToolDTOSchema, v.object({ type: v.literal('bash') })]),
        v.intersect([CreateComputerToolDTOSchema, v.object({ type: v.literal('computer') })]),
        v.intersect([CreateTextEditorToolDTOSchema, v.object({ type: v.literal('textEditor') })]),
        v.intersect([CreateQueryToolDTOSchema, v.object({ type: v.literal('query') })]),
        v.intersect([
          CreateGoogleCalendarCreateEventToolDTOSchema,
          v.object({ type: v.literal('google.calendar.event.create') }),
        ]),
        v.intersect([
          CreateGoogleSheetsRowAppendToolDTOSchema,
          v.object({ type: v.literal('google.sheets.row.append') }),
        ]),
        v.intersect([
          CreateGoogleCalendarCheckAvailabilityToolDTOSchema,
          v.object({ type: v.literal('google.calendar.availability.check') }),
        ]),
        v.intersect([
          CreateSlackSendMessageToolDTOSchema,
          v.object({ type: v.literal('slack.message.send') }),
        ]),
        v.intersect([CreateSmsToolDTOSchema, v.object({ type: v.literal('sms') })]),
        v.intersect([CreateMcpToolDTOSchema, v.object({ type: v.literal('mcp') })]),
        v.intersect([
          CreateGoHighLevelCalendarAvailabilityToolDTOSchema,
          v.object({ type: v.literal('gohighlevel.calendar.availability.check') }),
        ]),
        v.intersect([
          CreateGoHighLevelCalendarEventCreateToolDTOSchema,
          v.object({ type: v.literal('gohighlevel.calendar.event.create') }),
        ]),
        v.intersect([
          CreateGoHighLevelContactCreateToolDTOSchema,
          v.object({ type: v.literal('gohighlevel.contact.create') }),
        ]),
        v.intersect([
          CreateGoHighLevelContactGetToolDTOSchema,
          v.object({ type: v.literal('gohighlevel.contact.get') }),
        ]),
        v.intersect([CreateSipRequestToolDTOSchema, v.object({ type: v.literal('sipRequest') })]),
        v.intersect([CreateVoicemailToolDTOSchema, v.object({ type: v.literal('voicemail') })]),
      ]),
    )
    .output(
      v.union([
        v.intersect([ApiRequestToolSchema, v.object({ type: v.literal('apiRequest') })]),
        v.intersect([CodeToolSchema, v.object({ type: v.literal('code') })]),
        v.intersect([DtmfToolSchema, v.object({ type: v.literal('dtmf') })]),
        v.intersect([EndCallToolSchema, v.object({ type: v.literal('endCall') })]),
        v.intersect([FunctionToolSchema, v.object({ type: v.literal('function') })]),
        v.intersect([KnowledgeBaseToolSchema, v.object({ type: v.literal('knowledgeBase') })]),
        v.intersect([GhlToolSchema, v.object({ type: v.literal('GhlTool') })]),
        v.intersect([TransferCallToolSchema, v.object({ type: v.literal('transferCall') })]),
        v.intersect([HandoffToolSchema, v.object({ type: v.literal('handoff') })]),
        v.intersect([BashToolSchema, v.object({ type: v.literal('bash') })]),
        v.intersect([ComputerToolSchema, v.object({ type: v.literal('computer') })]),
        v.intersect([TextEditorToolSchema, v.object({ type: v.literal('textEditor') })]),
        v.intersect([QueryToolSchema, v.object({ type: v.literal('query') })]),
        v.intersect([
          GoogleCalendarCreateEventToolSchema,
          v.object({ type: v.literal('google.calendar.event.create') }),
        ]),
        v.intersect([
          GoogleSheetsRowAppendToolSchema,
          v.object({ type: v.literal('google.sheets.row.append') }),
        ]),
        v.intersect([
          GoogleCalendarCheckAvailabilityToolSchema,
          v.object({ type: v.literal('google.calendar.availability.check') }),
        ]),
        v.intersect([
          SlackSendMessageToolSchema,
          v.object({ type: v.literal('slack.message.send') }),
        ]),
        v.intersect([SmsToolSchema, v.object({ type: v.literal('sms') })]),
        v.intersect([McpToolSchema, v.object({ type: v.literal('mcp') })]),
        v.intersect([
          GoHighLevelCalendarAvailabilityToolSchema,
          v.object({ type: v.literal('gohighlevel.calendar.availability.check') }),
        ]),
        v.intersect([
          GoHighLevelCalendarEventCreateToolSchema,
          v.object({ type: v.literal('gohighlevel.calendar.event.create') }),
        ]),
        v.intersect([
          GoHighLevelContactCreateToolSchema,
          v.object({ type: v.literal('gohighlevel.contact.create') }),
        ]),
        v.intersect([
          GoHighLevelContactGetToolSchema,
          v.object({ type: v.literal('gohighlevel.contact.get') }),
        ]),
        v.intersect([SipRequestToolSchema, v.object({ type: v.literal('sipRequest') })]),
        v.intersect([VoicemailToolSchema, v.object({ type: v.literal('voicemail') })]),
      ]),
    ),
  getToolId: oc
    .route({ method: 'GET', path: '/tool/{id}', tags: ['Tools'], summary: 'Get Tool' })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.union([
        v.intersect([ApiRequestToolSchema, v.object({ type: v.literal('apiRequest') })]),
        v.intersect([CodeToolSchema, v.object({ type: v.literal('code') })]),
        v.intersect([DtmfToolSchema, v.object({ type: v.literal('dtmf') })]),
        v.intersect([EndCallToolSchema, v.object({ type: v.literal('endCall') })]),
        v.intersect([FunctionToolSchema, v.object({ type: v.literal('function') })]),
        v.intersect([KnowledgeBaseToolSchema, v.object({ type: v.literal('knowledgeBase') })]),
        v.intersect([GhlToolSchema, v.object({ type: v.literal('GhlTool') })]),
        v.intersect([TransferCallToolSchema, v.object({ type: v.literal('transferCall') })]),
        v.intersect([HandoffToolSchema, v.object({ type: v.literal('handoff') })]),
        v.intersect([BashToolSchema, v.object({ type: v.literal('bash') })]),
        v.intersect([ComputerToolSchema, v.object({ type: v.literal('computer') })]),
        v.intersect([TextEditorToolSchema, v.object({ type: v.literal('textEditor') })]),
        v.intersect([QueryToolSchema, v.object({ type: v.literal('query') })]),
        v.intersect([
          GoogleCalendarCreateEventToolSchema,
          v.object({ type: v.literal('google.calendar.event.create') }),
        ]),
        v.intersect([
          GoogleSheetsRowAppendToolSchema,
          v.object({ type: v.literal('google.sheets.row.append') }),
        ]),
        v.intersect([
          GoogleCalendarCheckAvailabilityToolSchema,
          v.object({ type: v.literal('google.calendar.availability.check') }),
        ]),
        v.intersect([
          SlackSendMessageToolSchema,
          v.object({ type: v.literal('slack.message.send') }),
        ]),
        v.intersect([SmsToolSchema, v.object({ type: v.literal('sms') })]),
        v.intersect([McpToolSchema, v.object({ type: v.literal('mcp') })]),
        v.intersect([
          GoHighLevelCalendarAvailabilityToolSchema,
          v.object({ type: v.literal('gohighlevel.calendar.availability.check') }),
        ]),
        v.intersect([
          GoHighLevelCalendarEventCreateToolSchema,
          v.object({ type: v.literal('gohighlevel.calendar.event.create') }),
        ]),
        v.intersect([
          GoHighLevelContactCreateToolSchema,
          v.object({ type: v.literal('gohighlevel.contact.create') }),
        ]),
        v.intersect([
          GoHighLevelContactGetToolSchema,
          v.object({ type: v.literal('gohighlevel.contact.get') }),
        ]),
        v.intersect([SipRequestToolSchema, v.object({ type: v.literal('sipRequest') })]),
        v.intersect([VoicemailToolSchema, v.object({ type: v.literal('voicemail') })]),
      ]),
    ),
  deleteToolId: oc
    .route({ method: 'DELETE', path: '/tool/{id}', tags: ['Tools'], summary: 'Delete Tool' })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.union([
        v.intersect([ApiRequestToolSchema, v.object({ type: v.literal('apiRequest') })]),
        v.intersect([CodeToolSchema, v.object({ type: v.literal('code') })]),
        v.intersect([DtmfToolSchema, v.object({ type: v.literal('dtmf') })]),
        v.intersect([EndCallToolSchema, v.object({ type: v.literal('endCall') })]),
        v.intersect([FunctionToolSchema, v.object({ type: v.literal('function') })]),
        v.intersect([KnowledgeBaseToolSchema, v.object({ type: v.literal('knowledgeBase') })]),
        v.intersect([GhlToolSchema, v.object({ type: v.literal('GhlTool') })]),
        v.intersect([TransferCallToolSchema, v.object({ type: v.literal('transferCall') })]),
        v.intersect([HandoffToolSchema, v.object({ type: v.literal('handoff') })]),
        v.intersect([BashToolSchema, v.object({ type: v.literal('bash') })]),
        v.intersect([ComputerToolSchema, v.object({ type: v.literal('computer') })]),
        v.intersect([TextEditorToolSchema, v.object({ type: v.literal('textEditor') })]),
        v.intersect([QueryToolSchema, v.object({ type: v.literal('query') })]),
        v.intersect([
          GoogleCalendarCreateEventToolSchema,
          v.object({ type: v.literal('google.calendar.event.create') }),
        ]),
        v.intersect([
          GoogleSheetsRowAppendToolSchema,
          v.object({ type: v.literal('google.sheets.row.append') }),
        ]),
        v.intersect([
          GoogleCalendarCheckAvailabilityToolSchema,
          v.object({ type: v.literal('google.calendar.availability.check') }),
        ]),
        v.intersect([
          SlackSendMessageToolSchema,
          v.object({ type: v.literal('slack.message.send') }),
        ]),
        v.intersect([SmsToolSchema, v.object({ type: v.literal('sms') })]),
        v.intersect([McpToolSchema, v.object({ type: v.literal('mcp') })]),
        v.intersect([
          GoHighLevelCalendarAvailabilityToolSchema,
          v.object({ type: v.literal('gohighlevel.calendar.availability.check') }),
        ]),
        v.intersect([
          GoHighLevelCalendarEventCreateToolSchema,
          v.object({ type: v.literal('gohighlevel.calendar.event.create') }),
        ]),
        v.intersect([
          GoHighLevelContactCreateToolSchema,
          v.object({ type: v.literal('gohighlevel.contact.create') }),
        ]),
        v.intersect([
          GoHighLevelContactGetToolSchema,
          v.object({ type: v.literal('gohighlevel.contact.get') }),
        ]),
        v.intersect([SipRequestToolSchema, v.object({ type: v.literal('sipRequest') })]),
        v.intersect([VoicemailToolSchema, v.object({ type: v.literal('voicemail') })]),
      ]),
    ),
  patchToolId: oc
    .route({ method: 'PATCH', path: '/tool/{id}', tags: ['Tools'], summary: 'Update Tool' })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.union([
        v.intersect([ApiRequestToolSchema, v.object({ type: v.literal('apiRequest') })]),
        v.intersect([CodeToolSchema, v.object({ type: v.literal('code') })]),
        v.intersect([DtmfToolSchema, v.object({ type: v.literal('dtmf') })]),
        v.intersect([EndCallToolSchema, v.object({ type: v.literal('endCall') })]),
        v.intersect([FunctionToolSchema, v.object({ type: v.literal('function') })]),
        v.intersect([KnowledgeBaseToolSchema, v.object({ type: v.literal('knowledgeBase') })]),
        v.intersect([GhlToolSchema, v.object({ type: v.literal('GhlTool') })]),
        v.intersect([TransferCallToolSchema, v.object({ type: v.literal('transferCall') })]),
        v.intersect([HandoffToolSchema, v.object({ type: v.literal('handoff') })]),
        v.intersect([BashToolSchema, v.object({ type: v.literal('bash') })]),
        v.intersect([ComputerToolSchema, v.object({ type: v.literal('computer') })]),
        v.intersect([TextEditorToolSchema, v.object({ type: v.literal('textEditor') })]),
        v.intersect([QueryToolSchema, v.object({ type: v.literal('query') })]),
        v.intersect([
          GoogleCalendarCreateEventToolSchema,
          v.object({ type: v.literal('google.calendar.event.create') }),
        ]),
        v.intersect([
          GoogleSheetsRowAppendToolSchema,
          v.object({ type: v.literal('google.sheets.row.append') }),
        ]),
        v.intersect([
          GoogleCalendarCheckAvailabilityToolSchema,
          v.object({ type: v.literal('google.calendar.availability.check') }),
        ]),
        v.intersect([
          SlackSendMessageToolSchema,
          v.object({ type: v.literal('slack.message.send') }),
        ]),
        v.intersect([SmsToolSchema, v.object({ type: v.literal('sms') })]),
        v.intersect([McpToolSchema, v.object({ type: v.literal('mcp') })]),
        v.intersect([
          GoHighLevelCalendarAvailabilityToolSchema,
          v.object({ type: v.literal('gohighlevel.calendar.availability.check') }),
        ]),
        v.intersect([
          GoHighLevelCalendarEventCreateToolSchema,
          v.object({ type: v.literal('gohighlevel.calendar.event.create') }),
        ]),
        v.intersect([
          GoHighLevelContactCreateToolSchema,
          v.object({ type: v.literal('gohighlevel.contact.create') }),
        ]),
        v.intersect([
          GoHighLevelContactGetToolSchema,
          v.object({ type: v.literal('gohighlevel.contact.get') }),
        ]),
        v.intersect([SipRequestToolSchema, v.object({ type: v.literal('sipRequest') })]),
        v.intersect([VoicemailToolSchema, v.object({ type: v.literal('voicemail') })]),
      ]),
    ),
  getFile: oc
    .route({ method: 'GET', path: '/file', tags: ['Files'], summary: 'List Files' })
    .input(
      v.object({
        purpose: v.optional(v.picklist(['assistant', 'composer-attachment', 'knowledge-base-v2'])),
      }),
    )
    .output(v.array(FileSchema)),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(FileSchema),
  deleteFileId: oc
    .route({ method: 'DELETE', path: '/file/{id}', tags: ['Files'], summary: 'Delete File' })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(FileSchema),
  patchFileId: oc
    .route({ method: 'PATCH', path: '/file/{id}', tags: ['Files'], summary: 'Update File' })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
            v.description('This is the name of the file. This is just for your own reference.'),
          ),
        ),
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
      }),
    )
    .output(v.array(KnowledgeBaseV2Schema)),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.array(KnowledgeBaseV2FileSchema)),
  postV2KnowledgeBaseIdFile: oc
    .route({
      method: 'POST',
      path: '/v2/knowledge-base/{id}/file',
      tags: ['Knowledge Bases V2'],
      summary: 'Attach and ingest a file',
      successStatus: 201,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        fileId: v.string(),
      }),
    )
    .output(KnowledgeBaseV2FileSchema),
  deleteV2KnowledgeBaseIdFileFileId: oc
    .route({
      method: 'DELETE',
      path: '/v2/knowledge-base/{id}/file/{fileId}',
      tags: ['Knowledge Bases V2'],
      summary: 'Detach a file',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        fileId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(KnowledgeBaseV2FileSchema),
  postV2KnowledgeBaseIdFileFileIdRetry: oc
    .route({
      method: 'POST',
      path: '/v2/knowledge-base/{id}/file/{fileId}/retry',
      tags: ['Knowledge Bases V2'],
      summary: 'Retry indexing a failed file',
      successStatus: 201,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        fileId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(KnowledgeBaseV2FileSchema),
  getV2KnowledgeBaseId: oc
    .route({
      method: 'GET',
      path: '/v2/knowledge-base/{id}',
      tags: ['Knowledge Bases V2'],
      summary: 'Get a Knowledge Base V2',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(KnowledgeBaseV2WithFilesSchema),
  deleteV2KnowledgeBaseId: oc
    .route({
      method: 'DELETE',
      path: '/v2/knowledge-base/{id}',
      tags: ['Knowledge Bases V2'],
      summary: 'Delete a Knowledge Base V2',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(KnowledgeBaseV2Schema),
  patchV2KnowledgeBaseId: oc
    .route({
      method: 'PATCH',
      path: '/v2/knowledge-base/{id}',
      tags: ['Knowledge Bases V2'],
      summary: 'Update a Knowledge Base V2',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(80))),
        description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(1000)))),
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
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
        ),
        sortOrder: v.optional(v.picklist(['ASC', 'DESC'])),
        sortBy: v.optional(v.picklist(['createdAt', 'duration', 'cost'])),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        createdAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(StructuredOutputSchema),
  deleteStructuredOutputId: oc
    .route({
      method: 'DELETE',
      path: '/structured-output/{id}',
      tags: ['Structured Outputs'],
      summary: 'Delete Structured Output',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(StructuredOutputSchema),
  patchStructuredOutputId: oc
    .route({
      method: 'PATCH',
      path: '/structured-output/{id}',
      tags: ['Structured Outputs'],
      summary: 'Update Structured Output',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        schemaOverride: v.string(),
        type: v.optional(
          v.pipe(
            v.picklist(['ai', 'regex']),
            v.description(
              "This is the type of structured output.\n\n- 'ai': Uses an LLM to extract structured data from the conversation (default).\n- 'regex': Uses a regex pattern to extract data from the transcript without an LLM.",
            ),
          ),
        ),
        regex: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
            v.description(
              "This is the regex pattern to match against the transcript.\n\nSimulation evaluations use a canonical transcript built from recorded messages:\nUser: and AI: dialogue, AI: tool_calls: JSON name/arguments records, and\nAI: tool_call_results: JSON results. System messages are excluded. These\nfixed labels apply even when custom artifact transcript labels are configured.\nTool payloads participate in first-match and all-match extraction in event order.\nAn empty message array falls back to the supplied transcript verbatim.\nProduction-call extraction and call preview use their existing transcripts,\nso previewing the same output on a simulation's call can return a different result.\n\nOnly used when type is 'regex'. Supports both raw patterns (e.g. '\\d+') and\nregex literal format (e.g. '/\\d+/gi'). Uses RE2 syntax for safety.\n\nThe result depends on the schema type:\n- boolean: true if the pattern matches, false otherwise\n- string: the first match or first capture group\n- number/integer: the first match parsed as a number\n- array: all matches",
            ),
          ),
        ),
        compliancePlan: v.optional(
          v.pipe(
            ComplianceOverrideSchema,
            v.description(
              'Compliance configuration for this output. Only enable overrides if no sensitive data will be stored.',
            ),
            v.metadata({ examples: [{ forceStoreOnHipaaEnabled: false }] }),
          ),
        ),
        conditions: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.union([
                  MinMessagesConditionSchema,
                  MinCallDurationConditionSchema,
                  EndedReasonConditionSchema,
                ]),
              ),
            ),
            v.description(
              'These are the conditions that gate the execution of this structured output. Every condition must pass for the structured output to run (AND semantics). When omitted or empty, no user-defined conditions gate this output. Send null to clear a previously saved gate.',
            ),
            v.metadata({
              examples: [
                [
                  { type: 'minMessages', count: 4 },
                  { type: 'minCallDuration', seconds: 10 },
                ],
              ],
            }),
          ),
        ),
        model: v.optional(
          v.pipe(
            v.union([
              WorkflowOpenAIModelSchema,
              WorkflowAnthropicModelSchema,
              WorkflowAnthropicBedrockModelSchema,
              WorkflowGoogleModelSchema,
              WorkflowCustomModelSchema,
            ]),
            v.description(
              "This is the model that will be used to extract the structured output.\n\nTo provide your own custom system and user prompts for structured output extraction, populate the messages array with your system and user messages. You can specify liquid templating in your system and user messages.\nFor text extraction, you must reference 'transcript', 'messages', or 'messagesWithConfidence' with the `{{}}` syntax to access the conversation history.\nIn structured outputs, `{{messages}}` includes conversation text and tool calls/results but omits caller transcription-confidence fields. Text extraction can use `{{messagesWithConfidence}}` when the output needs the original message history with transcription confidence. These variables also apply in structured-output schema descriptions. Audio-targeted (`messages-with-audio`) extraction ignores custom messages. Stored call artifacts and API messages retain their confidence data.\nBetween the system or user messages, you must reference a variation of the structured output with the `{{}}` syntax to access the structured output definition.\ni.e.:\n`{{structuredOutput}}`\n`{{structuredOutput.name}}`\n`{{structuredOutput.description}}`\n`{{structuredOutput.schema}}`\n\nIf model is not specified, GPT-4.1 will be used by default for extraction, utilizing default system and user prompts.\nIf messages or required fields are not specified, the default system and user prompts will be used.",
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
            v.description('This is the name of the structured output.'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This is the description of what the structured output extracts.\n\nUse this to provide context about what data will be extracted and how it will be used.',
            ),
          ),
        ),
        assistantIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "These are the assistant IDs that this structured output is linked to.\n\nWhen linked to assistants, this structured output will be available for extraction during those assistant's calls.",
            ),
          ),
        ),
        workflowIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "These are the workflow IDs that this structured output is linked to.\n\nWhen linked to workflows, this structured output will be available for extraction during those workflow's execution.",
            ),
          ),
        ),
        schema: v.optional(
          v.pipe(
            JsonSchemaSchema,
            v.description(
              'This is the JSON Schema definition for the structured output.\n\nDefines the structure and validation rules for the data that will be extracted. Supports all JSON Schema features including:\n- Objects and nested properties\n- Arrays and array validation\n- String, number, boolean, and null types\n- Enums and const values\n- Validation constraints (min/max, patterns, etc.)\n- Composition with allOf, anyOf, oneOf',
            ),
          ),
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
      v.union([
        v.intersect([
          StructuredOutputRunPreviewResponseSchema,
          v.record(v.string(), StructuredOutputRunResultSchema),
        ]),
        StructuredOutputRerunResponseSchema,
      ]),
    ),
  getEvalSimulationPersonality: oc
    .route({
      method: 'GET',
      path: '/eval/simulation/personality',
      tags: ['Simulation Personalities'],
      summary: 'List Personalities',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
        ),
        sortOrder: v.optional(v.picklist(['ASC', 'DESC'])),
        sortBy: v.optional(v.picklist(['createdAt', 'duration', 'cost'])),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        createdAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(v.array(PersonalitySchema)),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(PersonalitySchema),
  deleteEvalSimulationPersonalityId: oc
    .route({
      method: 'DELETE',
      path: '/eval/simulation/personality/{id}',
      tags: ['Simulation Personalities'],
      summary: 'Delete Personality',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(PersonalitySchema),
  patchEvalSimulationPersonalityId: oc
    .route({
      method: 'PATCH',
      path: '/eval/simulation/personality/{id}',
      tags: ['Simulation Personalities'],
      summary: 'Update Personality',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(80)),
            v.description('This is the name of the personality.'),
          ),
        ),
        assistant: v.optional(
          v.pipe(
            TransientAssistantDTOSchema,
            v.description(
              'Complete assistant replacement. Omitted credentials and redacted server secrets are preserved when their endpoint URL is unchanged. Send credentials: [] to clear credentials; omit a server container to remove it.',
            ),
          ),
        ),
        path: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/\/^[a-zA-Z0-9][a-zA-Z0-9._-]*(?:\/[a-zA-Z0-9][a-zA-Z0-9._-]*){0,2}$\//),
                v.maxCodePoints(255),
              ),
            ),
            v.description(
              'Optional folder path for organizing personalities.\nSupports up to 3 levels (e.g., "dept/feature/variant").\nSet to null to remove from folder.',
            ),
          ),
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
      v.object({
        idAny: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        name: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
        ),
        sortOrder: v.optional(v.picklist(['ASC', 'DESC'])),
        sortBy: v.optional(v.picklist(['createdAt', 'duration', 'cost'])),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        createdAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(v.array(ScenarioSchema)),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(ScenarioSchema),
  deleteEvalSimulationScenarioId: oc
    .route({
      method: 'DELETE',
      path: '/eval/simulation/scenario/{id}',
      tags: ['Simulation Scenarios'],
      summary: 'Delete Scenario',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(ScenarioSchema),
  patchEvalSimulationScenarioId: oc
    .route({
      method: 'PATCH',
      path: '/eval/simulation/scenario/{id}',
      tags: ['Simulation Scenarios'],
      summary: 'Update Scenario',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(80)),
            v.description('This is the name of the scenario.'),
          ),
        ),
        instructions: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(10000)),
            v.description(
              'This is the script/instructions for the tester to follow during the simulation.',
            ),
          ),
        ),
        evaluations: v.optional(
          v.pipe(
            v.array(EvaluationPlanItemSchema),
            v.description(
              'This is the evaluation plan for the simulation.\nEach item defines a structured output to extract, or with `transcriptReplay` a built-in metric, and evaluates it\nagainst an expected value.',
            ),
          ),
        ),
        hooks: v.optional(
          v.pipe(
            v.array(v.union([SimulationHookCallStartedSchema, SimulationHookCallEndedSchema])),
            v.description('Hooks to run on simulation lifecycle events'),
          ),
        ),
        targetOverrides: v.optional(
          v.pipe(
            AssistantOverridesSchema,
            v.description(
              'Complete override replacement. Omitted credentials and redacted server secrets are preserved when their endpoint URL is unchanged. Send credentials: [] to clear credentials; omit a server container to remove it.',
            ),
            v.metadata({
              examples: [{ variableValues: { customerName: 'Alice', orderId: '12345' } }],
            }),
          ),
        ),
        toolMocks: v.optional(v.array(ScenarioToolMockSchema)),
        latencyExpectations: v.optional(
          v.pipe(
            v.pipe(v.array(LatencyExpectationSchema), v.maxLength(20)),
            v.description(
              'Latency ceilings for voice simulations. Omit to leave unchanged; send an\nempty array to remove all latency expectations.',
            ),
          ),
        ),
        transcriptReplay: v.optional(
          v.pipe(
            v.nullable(TranscriptReplaySchema),
            v.description(
              'Transcript replay settings. Omit to leave unchanged; send null to turn the\nscenario back into a normal simulation, which then needs instructions and\nat least one evaluation. Turning a scenario into a replay needs\n`evaluations: []` in the same request.',
            ),
          ),
        ),
        path: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/\/^[a-zA-Z0-9][a-zA-Z0-9._-]*(?:\/[a-zA-Z0-9][a-zA-Z0-9._-]*){0,2}$\//),
                v.maxCodePoints(255),
              ),
            ),
            v.description(
              'Optional folder path for organizing scenarios.\nSupports up to 3 levels (e.g., "dept/feature/variant").\nSet to null to remove from folder.',
            ),
          ),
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
      v.object({
        suiteId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.maxLength(100),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        status: v.optional(v.picklist(['queued', 'running', 'ended'])),
        filterStatus: v.optional(v.picklist(['passed', 'failed', 'running'])),
        targetType: v.optional(v.picklist(['assistant', 'squad'])),
        targetId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
        ),
        sortOrder: v.optional(v.picklist(['ASC', 'DESC'])),
        sortBy: v.optional(v.picklist(['createdAt', 'duration', 'cost'])),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        createdAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(v.union([v.array(SimulationRunSchema), SimulationRunsPaginatedResponseSchema])),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(SimulationRunSchema),
  patchEvalSimulationRunId: oc
    .route({
      method: 'PATCH',
      path: '/eval/simulation/run/{id}',
      tags: ['Simulation Runs'],
      summary: 'Cancel Simulation Run',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(SimulationRunSchema),
  getEvalSimulationRunIdItem: oc
    .route({
      method: 'GET',
      path: '/eval/simulation/run/{id}/item',
      tags: ['Simulation Runs', 'Simulation Run Items'],
      summary: 'List Simulation Run Items',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        simulationId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        runId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        status: v.optional(
          v.picklist(['queued', 'running', 'evaluating', 'passed', 'failed', 'canceled']),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
        ),
        sortOrder: v.optional(v.picklist(['ASC', 'DESC'])),
        sortBy: v.optional(v.picklist(['createdAt', 'duration', 'cost'])),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        createdAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(v.union([v.array(SimulationRunItemSchema), SimulationRunItemsPaginatedResponseSchema])),
  getEvalSimulationRunIdItemItemId: oc
    .route({
      method: 'GET',
      path: '/eval/simulation/run/{id}/item/{itemId}',
      tags: ['Simulation Runs', 'Simulation Run Items'],
      summary: 'Get Simulation Run Item',
    })
    .input(v.object({ id: v.string(), itemId: v.string() }))
    .output(SimulationRunItemSchema),
  patchEvalSimulationRunIdItemItemId: oc
    .route({
      method: 'PATCH',
      path: '/eval/simulation/run/{id}/item/{itemId}',
      tags: ['Simulation Runs', 'Simulation Run Items'],
      summary: 'Cancel Simulation Run Item',
    })
    .input(v.object({ id: v.string(), itemId: v.string() }))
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
      v.object({
        id: v.string(),
        itemId: v.string(),
        force: v.string(),
        persist: v.optional(v.string()),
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
      v.object({
        assistantId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.maxLength(100),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        squadId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.maxLength(100),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        name: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
        ),
        sortOrder: v.optional(v.picklist(['ASC', 'DESC'])),
        sortBy: v.optional(v.picklist(['createdAt', 'duration', 'cost'])),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        createdAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(v.union([v.array(SimulationSuiteSchema), SimulationSuitesPaginatedResponseSchema])),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(SimulationSuiteSchema),
  getEvalSimulationSuiteId: oc
    .route({
      method: 'GET',
      path: '/eval/simulation/suite/{id}',
      tags: ['Simulation Suites'],
      summary: 'Get Simulation Suite',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(SimulationSuiteSchema),
  deleteEvalSimulationSuiteId: oc
    .route({
      method: 'DELETE',
      path: '/eval/simulation/suite/{id}',
      tags: ['Simulation Suites'],
      summary: 'Delete Simulation Suite',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(SimulationSuiteSchema),
  patchEvalSimulationSuiteId: oc
    .route({
      method: 'PATCH',
      path: '/eval/simulation/suite/{id}',
      tags: ['Simulation Suites'],
      summary: 'Update Simulation Suite',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(80)),
            v.description('This is the name of the simulation suite.'),
          ),
        ),
        slackWebhookUrl: v.optional(
          v.pipe(v.string(), v.description('This is the Slack webhook URL for notifications.')),
        ),
        simulationIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'This is the list of simulation IDs to include in the suite (replaces existing).',
            ),
          ),
        ),
        targetAssignments: v.optional(
          v.pipe(
            v.array(SimulationSuiteTargetAssignmentSchema),
            v.description('Optional assistant or squad assignments (replaces existing).'),
          ),
        ),
        path: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/\/^[a-zA-Z0-9][a-zA-Z0-9._-]*(?:\/[a-zA-Z0-9][a-zA-Z0-9._-]*){0,2}$\//),
                v.maxCodePoints(255),
              ),
            ),
            v.description(
              'Optional folder path for organizing simulation suites.\nSupports up to 3 levels (e.g., "dept/feature/variant").\nSet to null to remove from folder.',
            ),
          ),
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
      v.object({
        suiteId: v.string(),
        patchKey: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
          v.description(
            'A new key for each edit. Replaying an applied key changes nothing and returns the current suite. A suite remembers its last 50 keys, so never reuse one.',
          ),
        ),
        removeSimulationIds: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
              v.maxLength(100),
            ),
            v.description('Simulations to take out of the suite. They are unlinked, not deleted.'),
          ),
        ),
        edits: v.optional(
          v.pipe(
            v.pipe(v.array(SimulationOnboardingSuiteEditDTOSchema), v.maxLength(10)),
            v.description(
              'Simulations to rewrite in place, at most one edit per simulation: put every change for a simulation in one instruction.',
            ),
          ),
        ),
        retryFailed: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Regenerate the scenarios that failed or did not fit when the suite was generated.',
            ),
          ),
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
      v.object({
        idAny: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        standaloneOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
        ),
        sortOrder: v.optional(v.picklist(['ASC', 'DESC'])),
        sortBy: v.optional(v.picklist(['createdAt', 'duration', 'cost'])),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        createdAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(v.array(SimulationSchema)),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(SimulationSchema),
  deleteEvalSimulationId: oc
    .route({
      method: 'DELETE',
      path: '/eval/simulation/{id}',
      tags: ['Simulations'],
      summary: 'Delete Simulation',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(SimulationSchema),
  patchEvalSimulationId: oc
    .route({
      method: 'PATCH',
      path: '/eval/simulation/{id}',
      tags: ['Simulations'],
      summary: 'Update Simulation',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(80)),
            v.description('This is an optional friendly name for the simulation.'),
          ),
        ),
        scenarioId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('This is the ID of the scenario to use for this simulation.'),
          ),
        ),
        personalityId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('This is the ID of the personality to use for this simulation.'),
          ),
        ),
        path: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/\/^[a-zA-Z0-9][a-zA-Z0-9._-]*(?:\/[a-zA-Z0-9][a-zA-Z0-9._-]*){0,2}$\//),
                v.maxCodePoints(255),
              ),
            ),
            v.description(
              'Optional folder path for organizing simulations.\nSupports up to 3 levels (e.g., "dept/feature/variant").\nSet to null to remove from folder.',
            ),
          ),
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
      v.object({
        id: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
        ),
        sortOrder: v.optional(v.picklist(['ASC', 'DESC'])),
        sortBy: v.optional(v.picklist(['createdAt', 'duration', 'cost'])),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        createdAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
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
      v.union([
        v.intersect([CreateBarInsightFromCallTableDTOSchema, v.object({ type: v.literal('bar') })]),
        v.intersect([CreatePieInsightFromCallTableDTOSchema, v.object({ type: v.literal('pie') })]),
        v.intersect([
          CreateLineInsightFromCallTableDTOSchema,
          v.object({ type: v.literal('line') }),
        ]),
        v.intersect([
          CreateTextInsightFromCallTableDTOSchema,
          v.object({ type: v.literal('text') }),
        ]),
      ]),
    )
    .output(
      v.union([
        v.intersect([BarInsightSchema, v.object({ type: v.literal('bar') })]),
        v.intersect([PieInsightSchema, v.object({ type: v.literal('pie') })]),
        v.intersect([LineInsightSchema, v.object({ type: v.literal('line') })]),
        v.intersect([TextInsightSchema, v.object({ type: v.literal('text') })]),
      ]),
    ),
  getReportingInsightId: oc
    .route({
      method: 'GET',
      path: '/reporting/insight/{id}',
      tags: ['Insight'],
      summary: 'Get Insight',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.union([
        v.intersect([BarInsightSchema, v.object({ type: v.literal('bar') })]),
        v.intersect([PieInsightSchema, v.object({ type: v.literal('pie') })]),
        v.intersect([LineInsightSchema, v.object({ type: v.literal('line') })]),
        v.intersect([TextInsightSchema, v.object({ type: v.literal('text') })]),
      ]),
    ),
  deleteReportingInsightId: oc
    .route({
      method: 'DELETE',
      path: '/reporting/insight/{id}',
      tags: ['Insight'],
      summary: 'Delete Insight',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.union([
        v.intersect([BarInsightSchema, v.object({ type: v.literal('bar') })]),
        v.intersect([PieInsightSchema, v.object({ type: v.literal('pie') })]),
        v.intersect([LineInsightSchema, v.object({ type: v.literal('line') })]),
        v.intersect([TextInsightSchema, v.object({ type: v.literal('text') })]),
      ]),
    ),
  patchReportingInsightId: oc
    .route({
      method: 'PATCH',
      path: '/reporting/insight/{id}',
      tags: ['Insight'],
      summary: 'Update Insight',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.union([
        v.intersect([BarInsightSchema, v.object({ type: v.literal('bar') })]),
        v.intersect([PieInsightSchema, v.object({ type: v.literal('pie') })]),
        v.intersect([LineInsightSchema, v.object({ type: v.literal('line') })]),
        v.intersect([TextInsightSchema, v.object({ type: v.literal('text') })]),
      ]),
    ),
  postReportingInsightIdRun: oc
    .route({
      method: 'POST',
      path: '/reporting/insight/{id}/run',
      tags: ['Insight'],
      summary: 'Run Insight',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        formatPlan: v.optional(InsightRunFormatPlanSchema),
        timeRangeOverride: v.optional(
          v.pipe(
            InsightTimeRangeWithStepSchema,
            v.description(
              'This is the optional time range override for the insight.\nIf provided, overrides every field in the insight\'s timeRange.\nIf this is provided with missing fields, defaults will be used, not the insight\'s timeRange.\nstart default - "-7d"\nend default - "now"\nstep default - "day"\nFor Pie and Text Insights, step will be ignored even if provided.',
            ),
            v.metadata({ examples: ['{ start: "2025-01-01", end: "2025-01-07", step: "day" }'] }),
          ),
        ),
        assistantId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional runtime assistant scope for dashboards.\nThis is applied to call-table queries without mutating the saved insight.',
            ),
          ),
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
      v.union([
        v.intersect([CreateBarInsightFromCallTableDTOSchema, v.object({ type: v.literal('bar') })]),
        v.intersect([CreatePieInsightFromCallTableDTOSchema, v.object({ type: v.literal('pie') })]),
        v.intersect([
          CreateLineInsightFromCallTableDTOSchema,
          v.object({ type: v.literal('line') }),
        ]),
        v.intersect([
          CreateTextInsightFromCallTableDTOSchema,
          v.object({ type: v.literal('text') }),
        ]),
      ]),
    )
    .output(InsightRunResponseSchema),
  getReportingBoard: oc
    .route({ method: 'GET', path: '/reporting/board', tags: ['Board'], summary: 'Get Boards' })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
        ),
        sortOrder: v.optional(v.picklist(['ASC', 'DESC'])),
        sortBy: v.optional(v.picklist(['createdAt', 'duration', 'cost'])),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        createdAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(BoardSchema),
  deleteReportingBoardId: oc
    .route({
      method: 'DELETE',
      path: '/reporting/board/{id}',
      tags: ['Board'],
      summary: 'Delete Board',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(BoardSchema),
  patchReportingBoardId: oc
    .route({
      method: 'PATCH',
      path: '/reporting/board/{id}',
      tags: ['Board'],
      summary: 'Update Board',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        items: v.optional(
          v.pipe(
            v.array(v.union([BoardInsightItemSchema, BoardMetricWidgetItemSchema])),
            v.description(
              'This is the contents of the Board, which is an array of objects defining the type, contents, and position of the widgets on the Board.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
            v.description('This is the name of the Board.'),
          ),
        ),
        layout: v.optional(
          v.pipe(BoardLayoutSchema, v.description('This is the layout of the Board.')),
        ),
        timeRangeOverride: v.optional(
          v.pipe(
            InsightTimeRangeWithStepSchema,
            v.description(
              'This is the timerange override for the board.\nBy default, individual insights have their own timerange.\nThis is a global override for the board which will be passed to all insights on the board.',
            ),
          ),
        ),
      }),
    )
    .output(BoardSchema),
  getEval: oc
    .route({ method: 'GET', path: '/eval', tags: ['Eval'], summary: 'List Evals' })
    .input(
      v.object({
        id: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
        ),
        sortOrder: v.optional(v.picklist(['ASC', 'DESC'])),
        sortBy: v.optional(v.picklist(['createdAt', 'duration', 'cost'])),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        createdAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(EvalSchema),
  deleteEvalId: oc
    .route({ method: 'DELETE', path: '/eval/{id}', tags: ['Eval'], summary: 'Delete Eval' })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(EvalSchema),
  patchEvalId: oc
    .route({ method: 'PATCH', path: '/eval/{id}', tags: ['Eval'], summary: 'Update Eval' })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        messages: v.optional(
          v.pipe(
            v.array(
              v.union([
                ChatEvalAssistantMessageMockSchema,
                ChatEvalSystemMessageMockSchema,
                ChatEvalToolResponseMessageMockSchema,
                ChatEvalToolResponseMessageEvaluationSchema,
                ChatEvalUserMessageMockSchema,
                ChatEvalAssistantMessageEvaluationSchema,
              ]),
            ),
            v.description(
              "This is the mock conversation that will be used to evaluate the flow of the conversation.\n\nMock Messages are used to simulate the flow of the conversation\n\nEvaluation Messages are used as checkpoints in the flow where the model's response to previous conversation needs to be evaluated to check the content and tool calls",
            ),
            v.metadata({
              examples: [
                '[{ role: "user", content: "Hello, how are you?" }, { role: "assistant", judgePlan: { type: "exact", content: "I am good, thank you!" } }]',
              ],
            }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(80)),
            v.description(
              'This is the name of the eval.\nIt helps identify what the eval is checking for.',
            ),
            v.metadata({ examples: ['Verified User Flow Eval'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(500)),
            v.description(
              'This is the description of the eval.\nThis helps describe the eval and its purpose in detail. It will not be used to evaluate the flow of the conversation.',
            ),
            v.metadata({ examples: ['This eval checks if the user flow is verified.'] }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.literal('chat.mockConversation'),
            v.description(
              'This is the type of the eval.\nCurrently it is fixed to `chat.mockConversation`.',
            ),
            v.metadata({ examples: ['chat.mockConversation'] }),
          ),
        ),
      }),
    )
    .output(EvalSchema),
  getEvalRunId: oc
    .route({ method: 'GET', path: '/eval/run/{id}', tags: ['Eval'], summary: 'Get Eval Run' })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(EvalRunSchema),
  deleteEvalRunId: oc
    .route({ method: 'DELETE', path: '/eval/run/{id}', tags: ['Eval'], summary: 'Delete Eval Run' })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(EvalRunSchema),
  getEvalRun: oc
    .route({ method: 'GET', path: '/eval/run', tags: ['Eval'], summary: 'List Eval Runs' })
    .input(
      v.object({
        sortBy: v.optional(v.literal('createdAt')),
        search: v.optional(v.pipe(v.string(), v.maxCodePoints(256))),
        id: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        createdAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
        ),
        sortOrder: v.optional(v.picklist(['ASC', 'DESC'])),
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
    .output(v.object({})),
  getObservabilityScorecardId: oc
    .route({
      method: 'GET',
      path: '/observability/scorecard/{id}',
      tags: ['Observability/Scorecard'],
      summary: 'Get Scorecard',
    })
    .input(v.object({ id: v.string() }))
    .output(ScorecardSchema),
  deleteObservabilityScorecardId: oc
    .route({
      method: 'DELETE',
      path: '/observability/scorecard/{id}',
      tags: ['Observability/Scorecard'],
      summary: 'Delete Scorecard',
    })
    .input(v.object({ id: v.string() }))
    .output(ScorecardSchema),
  patchObservabilityScorecardId: oc
    .route({
      method: 'PATCH',
      path: '/observability/scorecard/{id}',
      tags: ['Observability/Scorecard'],
      summary: 'Update Scorecard',
    })
    .input(
      v.object({
        id: v.string(),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(80)),
            v.description(
              'This is the name of the scorecard. It is only for user reference and will not be used for any evaluation.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(500)),
            v.description(
              'This is the description of the scorecard. It is only for user reference and will not be used for any evaluation.',
            ),
          ),
        ),
        metrics: v.optional(
          v.pipe(
            v.array(ScorecardMetricSchema),
            v.description(
              'These are the metrics that will be used to evaluate the scorecard.\nEach metric will have a set of conditions and points that will be used to generate the score.',
            ),
          ),
        ),
        assistantIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "These are the assistant IDs that this scorecard is linked to.\nWhen linked to assistants, this scorecard will be available for evaluation during those assistants' calls.",
            ),
          ),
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
      v.object({
        id: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
        ),
        sortOrder: v.optional(v.picklist(['ASC', 'DESC'])),
        sortBy: v.optional(v.picklist(['createdAt', 'duration', 'cost'])),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        createdAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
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
      v.object({
        provider: v.picklist(['cartesia', '11labs']),
        resourceName: v.literal('pronunciation-dictionary'),
        id: v.optional(v.string()),
        resourceId: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
        ),
        sortOrder: v.optional(v.picklist(['ASC', 'DESC'])),
        sortBy: v.optional(v.picklist(['createdAt', 'duration', 'cost'])),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        createdAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        createdAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtGe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updatedAtLe: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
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
      v.object({
        provider: v.picklist(['cartesia', '11labs']),
        resourceName: v.literal('pronunciation-dictionary'),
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
      v.object({
        provider: v.picklist(['cartesia', '11labs']),
        resourceName: v.literal('pronunciation-dictionary'),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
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
      v.object({
        provider: v.picklist(['cartesia', '11labs']),
        resourceName: v.literal('pronunciation-dictionary'),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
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
      v.object({
        provider: v.picklist(['cartesia', '11labs']),
        resourceName: v.literal('pronunciation-dictionary'),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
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
    .output(v.array(AnalyticsQueryResultSchema)),
}
