import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(1000),
          )
          .exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(z.array(AssistantSchema)),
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
    .input(z.object({ id: z.uuid() }))
    .output(AssistantSchema),
  deleteAssistantId: oc
    .route({
      method: 'DELETE',
      path: '/assistant/{id}',
      tags: ['Assistants'],
      summary: 'Delete Assistant',
    })
    .input(z.object({ id: z.uuid() }))
    .output(AssistantSchema),
  patchAssistantId: oc
    .route({
      method: 'PATCH',
      path: '/assistant/{id}',
      tags: ['Assistants'],
      summary: 'Update Assistant',
    })
    .input(
      z.object({
        id: z.uuid(),
        transcriber: z
          .xor([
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
          ])
          .meta({ description: "These are the options for the assistant's transcriber." })
          .exactOptional(),
        model: z
          .xor([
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
          ])
          .meta({ description: "These are the options for the assistant's LLM." })
          .exactOptional(),
        voice: z
          .xor([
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
          ])
          .meta({ description: "These are the options for the assistant's voice." })
          .exactOptional(),
        firstMessage: z
          .string()
          .meta({
            description:
              'This is the first message that the assistant will say. This can also be a URL to a containerized audio file (mp3, wav, etc.).\n\nIf unspecified, assistant will wait for user to speak and use the model to respond once they speak.',
            examples: ['Hello! How can I help you today?'],
          })
          .exactOptional(),
        firstMessageInterruptionsEnabled: z.boolean().default(false).exactOptional(),
        firstMessageMode: z
          .enum([
            'assistant-speaks-first',
            'assistant-speaks-first-with-model-generated-message',
            'assistant-waits-for-user',
          ])
          .meta({
            description:
              "This is the mode for the first message. Default is 'assistant-speaks-first'.\n\nUse:\n- 'assistant-speaks-first' to have the assistant speak first.\n- 'assistant-waits-for-user' to have the assistant wait for the user to speak first.\n- 'assistant-speaks-first-with-model-generated-message' to have the assistant speak first with a message generated by the model based on the conversation state. (`assistant.model.messages` at call start, `call.messages` at squad transfer points).\n\n@default 'assistant-speaks-first'",
            examples: ['assistant-speaks-first'],
          })
          .exactOptional(),
        voicemailDetection: z
          .xor([
            z.literal('off'),
            GoogleVoicemailDetectionPlanSchema,
            OpenAIVoicemailDetectionPlanSchema,
            TwilioVoicemailDetectionPlanSchema,
            VapiVoicemailDetectionPlanSchema,
          ])
          .meta({
            description:
              'These are the settings to configure or disable voicemail detection. Alternatively, voicemail detection can be configured using the model.tools=[VoicemailTool].\nBy default, voicemail detection is disabled.',
          })
          .exactOptional(),
        clientMessages: z
          .union([
            z.literal('conversation-update'),
            z.literal('assistant.speechStarted'),
            z.literal('function-call'),
            z.literal('function-call-result'),
            z.literal('hang'),
            z.literal('language-changed'),
            z.literal('metadata'),
            z.literal('model-output'),
            z.literal('speech-update'),
            z.literal('status-update'),
            z.literal('transcript'),
            z.literal('tool-calls'),
            z.literal('tool-calls-result'),
            z.literal('tool.completed'),
            z.literal('transfer-update'),
            z.literal('user-interrupted'),
            z.literal('voice-input'),
            z.literal('workflow.node.started'),
            z.literal('assistant.started'),
            z.literal('guardrail-event'),
          ])
          .meta({
            description:
              'These are the messages that will be sent to your Client SDKs. Default is conversation-update,function-call,hang,model-output,speech-update,status-update,transfer-update,transcript,tool-calls,user-interrupted,voice-input,workflow.node.started,assistant.started. You can check the shape of the messages in ClientMessage schema.',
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
          })
          .exactOptional(),
        serverMessages: z
          .union([
            z.literal('assistant.started'),
            z.literal('assistant.speechStarted'),
            z.literal('conversation-update'),
            z.literal('end-of-call-report'),
            z.literal('function-call'),
            z.literal('hang'),
            z.literal('language-changed'),
            z.literal('language-change-detected'),
            z.literal('model-output'),
            z.literal('phone-call-control'),
            z.literal('speech-update'),
            z.literal('status-update'),
            z.literal('transcript'),
            z.literal('transcript[transcriptType="final"]'),
            z.literal('tool-calls'),
            z.literal('transfer-destination-request'),
            z.literal('handoff-destination-request'),
            z.literal('transfer-update'),
            z.literal('user-interrupted'),
            z.literal('voice-input'),
            z.literal('chat.created'),
            z.literal('chat.deleted'),
            z.literal('session.created'),
            z.literal('session.updated'),
            z.literal('session.deleted'),
            z.literal('call.deleted'),
            z.literal('call.delete.failed'),
            z.literal('call.artifact.upload'),
          ])
          .meta({
            description:
              'These are the messages that will be sent to your Server URL. Default is conversation-update,end-of-call-report,function-call,hang,speech-update,status-update,tool-calls,transfer-destination-request,handoff-destination-request,user-interrupted,assistant.started. You can check the shape of the messages in ServerMessage schema.',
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
          })
          .exactOptional(),
        maxDurationSeconds: z
          .number()
          .min(10)
          .max(43200)
          .meta({
            description:
              'This is the maximum number of seconds that the call will last. When the call reaches this duration, it will be ended.\n\n@default 600 (10 minutes)',
            examples: [600],
          })
          .exactOptional(),
        backgroundSound: z
          .xor([
            z
              .enum(['off', 'office', 'white-noise', 'city', 'crowd', 'farm'])
              .meta({ examples: ['office'] }),
            z.url().meta({ examples: ['https://example.com/my-sound.mp3'] }),
          ])
          .meta({
            description:
              "This is the background sound in the call. Default for phone calls is 'office' and default for web calls is 'off'.\nBundled sounds: 'office', 'white-noise', 'city', 'crowd' and 'farm'. GPT Live assistants don't play 'office'.\nYou can also provide a custom sound by providing a URL to an audio file.",
          })
          .exactOptional(),
        modelOutputInMessagesEnabled: z
          .boolean()
          .meta({
            description:
              "This determines whether the model's output is used in conversation history rather than the transcription of assistant's speech.\n\n@default false",
            examples: [false],
          })
          .exactOptional(),
        transportConfigurations: z
          .array(z.xor([TransportConfigurationTwilioSchema]))
          .meta({
            description:
              "These are the configurations to be passed to the transport providers of assistant's calls, like Twilio. You can store multiple configurations for different transport providers. For a call, only the configuration matching the call transport provider is used.",
          })
          .exactOptional(),
        observabilityPlan: z
          .xor([LangfuseObservabilityPlanSchema])
          .meta({
            description:
              "This is the plan for observability of assistant's calls.\n\nCurrently, only Langfuse is supported.",
          })
          .exactOptional(),
        credentials: z
          .array(
            z.xor([
              z.intersection(
                CreateAnthropicCredentialDTOSchema,
                z.object({ provider: z.literal('anthropic') }),
              ),
              z.intersection(
                CreateAnthropicBedrockCredentialDTOSchema,
                z.object({ provider: z.literal('anthropic-bedrock') }),
              ),
              z.intersection(
                CreateAnyscaleCredentialDTOSchema,
                z.object({ provider: z.literal('anyscale') }),
              ),
              z.intersection(
                CreateAssemblyAICredentialDTOSchema,
                z.object({ provider: z.literal('assembly-ai') }),
              ),
              z.intersection(
                CreateAzureCredentialDTOSchema,
                z.object({ provider: z.literal('azure') }),
              ),
              z.intersection(
                CreateAzureOpenAICredentialDTOSchema,
                z.object({ provider: z.literal('azure-openai') }),
              ),
              z.intersection(
                CreateByoSipTrunkCredentialDTOSchema,
                z.object({ provider: z.literal('byo-sip-trunk') }),
              ),
              z.intersection(
                CreateCartesiaCredentialDTOSchema,
                z.object({ provider: z.literal('cartesia') }),
              ),
              z.intersection(
                CreateCerebrasCredentialDTOSchema,
                z.object({ provider: z.literal('cerebras') }),
              ),
              z.intersection(
                CreateCloudflareCredentialDTOSchema,
                z.object({ provider: z.literal('cloudflare') }),
              ),
              z.intersection(
                CreateCustomLLMCredentialDTOSchema,
                z.object({ provider: z.literal('custom-llm') }),
              ),
              z.intersection(
                CreateDeepgramCredentialDTOSchema,
                z.object({ provider: z.literal('deepgram') }),
              ),
              z.intersection(
                CreateDeepInfraCredentialDTOSchema,
                z.object({ provider: z.literal('deepinfra') }),
              ),
              z.intersection(
                CreateDeepSeekCredentialDTOSchema,
                z.object({ provider: z.literal('deep-seek') }),
              ),
              z.intersection(
                CreateElevenLabsCredentialDTOSchema,
                z.object({ provider: z.literal('11labs') }),
              ),
              z.intersection(
                CreateGcpCredentialDTOSchema,
                z.object({ provider: z.literal('gcp') }),
              ),
              z.intersection(
                CreateGladiaCredentialDTOSchema,
                z.object({ provider: z.literal('gladia') }),
              ),
              z.intersection(
                CreateGoHighLevelCredentialDTOSchema,
                z.object({ provider: z.literal('gohighlevel') }),
              ),
              z.intersection(
                CreateGoogleCredentialDTOSchema,
                z.object({ provider: z.literal('google') }),
              ),
              z.intersection(
                CreateGroqCredentialDTOSchema,
                z.object({ provider: z.literal('groq') }),
              ),
              z.intersection(
                CreateHumeCredentialDTOSchema,
                z.object({ provider: z.literal('hume') }),
              ),
              z.intersection(
                CreateInflectionAICredentialDTOSchema,
                z.object({ provider: z.literal('inflection-ai') }),
              ),
              z.intersection(
                CreateLangfuseCredentialDTOSchema,
                z.object({ provider: z.literal('langfuse') }),
              ),
              z.intersection(
                CreateLmntCredentialDTOSchema,
                z.object({ provider: z.literal('lmnt') }),
              ),
              z.intersection(
                CreateMakeCredentialDTOSchema,
                z.object({ provider: z.literal('make') }),
              ),
              z.intersection(
                CreateMistralCredentialDTOSchema,
                z.object({ provider: z.literal('mistral') }),
              ),
              z.intersection(
                CreateNeuphonicCredentialDTOSchema,
                z.object({ provider: z.literal('neuphonic') }),
              ),
              z.intersection(
                CreateOpenAICredentialDTOSchema,
                z.object({ provider: z.literal('openai') }),
              ),
              z.intersection(
                CreateOpenRouterCredentialDTOSchema,
                z.object({ provider: z.literal('openrouter') }),
              ),
              z.intersection(
                CreatePerplexityAICredentialDTOSchema,
                z.object({ provider: z.literal('perplexity-ai') }),
              ),
              z.intersection(
                CreatePlayHTCredentialDTOSchema,
                z.object({ provider: z.literal('playht') }),
              ),
              z.intersection(
                CreateRimeAICredentialDTOSchema,
                z.object({ provider: z.literal('rime-ai') }),
              ),
              z.intersection(
                CreateRunpodCredentialDTOSchema,
                z.object({ provider: z.literal('runpod') }),
              ),
              z.intersection(CreateS3CredentialDTOSchema, z.object({ provider: z.literal('s3') })),
              z.intersection(
                CreateS3CompatibleCredentialDTOSchema,
                z.object({ provider: z.literal('s3-compatible') }),
              ),
              z.intersection(
                CreateSmallestAICredentialDTOSchema,
                z.object({ provider: z.literal('smallest-ai') }),
              ),
              z.intersection(
                CreateSpeechmaticsCredentialDTOSchema,
                z.object({ provider: z.literal('speechmatics') }),
              ),
              z.intersection(
                CreateSonioxCredentialDTOSchema,
                z.object({ provider: z.literal('soniox') }),
              ),
              z.intersection(
                CreateReson8CredentialDTOSchema,
                z.object({ provider: z.literal('reson8') }),
              ),
              z.intersection(
                CreateSupabaseCredentialDTOSchema,
                z.object({ provider: z.literal('supabase') }),
              ),
              z.intersection(
                CreateTavusCredentialDTOSchema,
                z.object({ provider: z.literal('tavus') }),
              ),
              z.intersection(
                CreateTogetherAICredentialDTOSchema,
                z.object({ provider: z.literal('together-ai') }),
              ),
              z.intersection(
                CreateTwilioCredentialDTOSchema,
                z.object({ provider: z.literal('twilio') }),
              ),
              z.intersection(
                CreateVonageCredentialDTOSchema,
                z.object({ provider: z.literal('vonage') }),
              ),
              z.intersection(
                CreateWebhookCredentialDTOSchema,
                z.object({ provider: z.literal('webhook') }),
              ),
              z.intersection(
                CreateCustomCredentialDTOSchema,
                z.object({ provider: z.literal('custom-credential') }),
              ),
              z.intersection(
                CreateXAiCredentialDTOSchema,
                z.object({ provider: z.literal('xai') }),
              ),
              z.intersection(
                CreateMicrosoftCredentialDTOSchema,
                z.object({ provider: z.literal('microsoft') }),
              ),
              z.intersection(
                CreateGoogleCalendarOAuth2ClientCredentialDTOSchema,
                z.object({ provider: z.literal('google.calendar.oauth2-client') }),
              ),
              z.intersection(
                CreateGoogleCalendarOAuth2AuthorizationCredentialDTOSchema,
                z.object({ provider: z.literal('google.calendar.oauth2-authorization') }),
              ),
              z.intersection(
                CreateGoogleSheetsOAuth2AuthorizationCredentialDTOSchema,
                z.object({ provider: z.literal('google.sheets.oauth2-authorization') }),
              ),
              z.intersection(
                CreateSlackOAuth2AuthorizationCredentialDTOSchema,
                z.object({ provider: z.literal('slack.oauth2-authorization') }),
              ),
              z.intersection(
                CreateGoHighLevelMCPCredentialDTOSchema,
                z.object({ provider: z.literal('ghl.oauth2-authorization') }),
              ),
              z.intersection(
                CreateInworldCredentialDTOSchema,
                z.object({ provider: z.literal('inworld') }),
              ),
              z.intersection(
                CreateMinimaxCredentialDTOSchema,
                z.object({ provider: z.literal('minimax') }),
              ),
              z.intersection(
                CreateWellSaidCredentialDTOSchema,
                z.object({ provider: z.literal('wellsaid') }),
              ),
              z.intersection(
                CreateEmailCredentialDTOSchema,
                z.object({ provider: z.literal('email') }),
              ),
              z.intersection(
                CreateSlackWebhookCredentialDTOSchema,
                z.object({ provider: z.literal('slack-webhook') }),
              ),
            ]),
          )
          .meta({
            description:
              'These are dynamic credentials that will be used for the assistant calls. By default, all the credentials are available for use in the call but you can supplement an additional credentials using this. Dynamic credentials override existing credentials.',
          })
          .exactOptional(),
        hooks: z
          .array(
            z.xor([
              CallHookCallEndingSchema,
              CallHookAssistantSpeechInterruptedSchema,
              CallHookCustomerSpeechInterruptedSchema,
              CallHookCustomerSpeechTimeoutSchema,
              SessionCreatedHookSchema,
            ]),
          )
          .meta({
            description: 'This is a set of actions that will be performed on certain events.',
          })
          .exactOptional(),
        name: z
          .string()
          .max(40)
          .meta({
            description:
              'This is the name of the assistant.\n\nThis is required when you want to transfer between assistants in a call.',
          })
          .exactOptional(),
        voicemailMessage: z
          .string()
          .max(1000)
          .meta({
            description:
              'This is the message that the assistant will say if the call is forwarded to voicemail.\n\nIf unspecified, it will hang up.',
          })
          .exactOptional(),
        endCallMessage: z
          .string()
          .max(1000)
          .meta({
            description:
              'This is the message that the assistant will say if it ends the call.\n\nIf unspecified, it will hang up without saying anything.',
          })
          .exactOptional(),
        endCallPhrases: z
          .array(z.string().min(2).max(140))
          .meta({
            description:
              'This list contains phrases that, if spoken by the assistant, will trigger the call to be hung up. Case insensitive.',
          })
          .exactOptional(),
        compliancePlan: CompliancePlanSchema.exactOptional(),
        metadata: z
          .object({})
          .meta({ description: 'This is for metadata you want to store on the assistant.' })
          .exactOptional(),
        backgroundSpeechDenoisingPlan: BackgroundSpeechDenoisingPlanSchema.meta({
          description:
            'This enables filtering of noise and background speech while the user is talking.\n\nFeatures:\n- Smart denoising using Krisp\n- Fourier denoising\n\nSmart denoising can be combined with or used independently of Fourier denoising.\n\nOrder of precedence:\n- Smart denoising\n- Fourier denoising',
        }).exactOptional(),
        analysisPlan: AnalysisPlanSchema.meta({
          description:
            "This is the plan for analysis of assistant's calls. Stored in `call.analysis`.",
          deprecated: true,
        }).exactOptional(),
        artifactPlan: ArtifactPlanSchema.meta({
          description:
            "This is the plan for artifacts generated during assistant's calls. Stored in `call.artifact`.",
        }).exactOptional(),
        startSpeakingPlan: StartSpeakingPlanSchema.meta({
          description:
            "This is the plan for when the assistant should start talking.\n\nYou should configure this if you're running into these issues:\n- The assistant is too slow to start talking after the customer is done speaking.\n- The assistant is too fast to start talking after the customer is done speaking.\n- The assistant is so fast that it's actually interrupting the customer.",
        }).exactOptional(),
        stopSpeakingPlan: StopSpeakingPlanSchema.meta({
          description:
            "This is the plan for when assistant should stop talking on customer interruption.\n\nYou should configure this if you're running into these issues:\n- The assistant is too slow to recognize customer's interruption.\n- The assistant is too fast to recognize customer's interruption.\n- The assistant is getting interrupted by phrases that are just acknowledgments.\n- The assistant is getting interrupted by background noises.\n- The assistant is not properly stopping -- it starts talking right after getting interrupted.",
        }).exactOptional(),
        monitorPlan: MonitorPlanSchema.meta({
          description:
            "This is the plan for real-time monitoring of the assistant's calls.\n\nUsage:\n- To enable live listening of the assistant's calls, set `monitorPlan.listenEnabled` to `true`.\n- To enable live control of the assistant's calls, set `monitorPlan.controlEnabled` to `true`.\n- To attach monitors to the assistant, set `monitorPlan.monitorIds` to the set of monitor ids.",
        }).exactOptional(),
        credentialIds: z
          .array(z.string())
          .meta({
            description:
              'These are the credentials that will be used for the assistant calls. By default, all the credentials are available for use in the call but you can provide a subset using this.',
          })
          .exactOptional(),
        server: ServerSchema.meta({
          description:
            'This is where Vapi will send webhooks. You can find all webhooks available along with their shape in ServerMessage schema.\n\nThe order of precedence is:\n\n1. assistant.server.url\n2. phoneNumber.serverUrl\n3. org.serverUrl',
        }).exactOptional(),
        keypadInputPlan: KeypadInputPlanSchema.exactOptional(),
      }),
    )
    .output(AssistantSaveResponseSchema),
  getSquad: oc
    .route({ method: 'GET', path: '/squad', tags: ['Squads'], summary: 'List Squads' })
    .input(
      z.object({
        idAny: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(1000),
          )
          .exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(z.array(SquadSchema)),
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
    .input(z.object({ id: z.uuid() }))
    .output(SquadSchema),
  deleteSquadId: oc
    .route({ method: 'DELETE', path: '/squad/{id}', tags: ['Squads'], summary: 'Delete Squad' })
    .input(z.object({ id: z.uuid() }))
    .output(SquadSchema),
  patchSquadId: oc
    .route({ method: 'PATCH', path: '/squad/{id}', tags: ['Squads'], summary: 'Update Squad' })
    .input(
      z.object({
        id: z.uuid(),
        name: z.string().meta({ description: 'This is the name of the squad.' }).exactOptional(),
        members: z
          .array(SquadMemberDTOSchema)
          .meta({
            description:
              'This is the list of assistants that make up the squad.\n\nThe call will start with the first assistant in the list.',
          }),
        membersOverrides: AssistantOverridesSchema.meta({
          description:
            "This can be used to override all the assistants' settings and provide values for their template variables.\n\nBoth `membersOverrides` and `members[n].assistantOverrides` can be used together. First, `members[n].assistantOverrides` is applied. Then, `membersOverrides` is applied as a global override.",
        }).exactOptional(),
      }),
    )
    .output(SquadSchema),
  getCall: oc
    .route({ method: 'GET', path: '/call', tags: ['Calls'], summary: 'List Calls' })
    .input(
      z.object({
        id: z.string().exactOptional(),
        assistantId: z.string().exactOptional(),
        phoneNumberId: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(1000),
          )
          .exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(z.array(CallSchema)),
  postCall: oc
    .route({
      method: 'POST',
      path: '/call',
      tags: ['Calls'],
      summary: 'Create Call',
      successStatus: 201,
    })
    .input(CreateCallDTOSchema)
    .output(z.xor([CallSchema, CallBatchResponseSchema])),
  getCallId: oc
    .route({ method: 'GET', path: '/call/{id}', tags: ['Calls'], summary: 'Get Call' })
    .input(z.object({ id: z.uuid() }))
    .output(CallSchema),
  deleteCallId: oc
    .route({ method: 'DELETE', path: '/call/{id}', tags: ['Calls'], summary: 'Delete Call' })
    .input(DeleteCallDTOSchema)
    .output(CallSchema),
  patchCallId: oc
    .route({ method: 'PATCH', path: '/call/{id}', tags: ['Calls'], summary: 'Update Call' })
    .input(
      z.object({
        id: z.uuid(),
        name: z
          .string()
          .max(40)
          .meta({
            description: 'This is the name of the call. This is just for your own reference.',
          })
          .exactOptional(),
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
    .input(z.object({ id: z.uuid() })),
  getCallIdStereoRecording: oc
    .route({
      method: 'GET',
      path: '/call/{id}/stereo-recording',
      tags: ['Calls'],
      summary: 'Download Call Stereo Recording',
    })
    .input(z.object({ id: z.uuid() })),
  getCallIdVideoRecording: oc
    .route({
      method: 'GET',
      path: '/call/{id}/video-recording',
      tags: ['Calls'],
      summary: 'Download Call Video Recording',
    })
    .input(z.object({ id: z.uuid() })),
  getCallIdCustomerRecording: oc
    .route({
      method: 'GET',
      path: '/call/{id}/customer-recording',
      tags: ['Calls'],
      summary: 'Download Call Customer Recording',
    })
    .input(z.object({ id: z.uuid() })),
  getCallIdAssistantRecording: oc
    .route({
      method: 'GET',
      path: '/call/{id}/assistant-recording',
      tags: ['Calls'],
      summary: 'Download Call Assistant Recording',
    })
    .input(z.object({ id: z.uuid() })),
  getCallIdPcap: oc
    .route({
      method: 'GET',
      path: '/call/{id}/pcap',
      tags: ['Calls'],
      summary: 'Download Call Packet Capture (pcap)',
    })
    .input(z.object({ id: z.uuid() })),
  getCallIdCallLogs: oc
    .route({
      method: 'GET',
      path: '/call/{id}/call-logs',
      tags: ['Calls'],
      summary: 'Download Call Logs',
    })
    .input(z.object({ id: z.uuid() })),
  getChat: oc
    .route({ method: 'GET', path: '/chat', tags: ['Chats'], summary: 'List Chats' })
    .input(
      z.object({
        id: z.string().exactOptional(),
        assistantId: z.string().exactOptional(),
        assistantIdAny: z
          .string()
          .meta({ examples: ['assistant-1,assistant-2,assistant-3'] })
          .exactOptional(),
        squadId: z.string().exactOptional(),
        sessionId: z.string().exactOptional(),
        previousChatId: z.string().exactOptional(),
        idAny: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(1000),
          )
          .exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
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
    .output(z.xor([ChatSchema, CreateChatStreamResponseSchema])),
  getChatId: oc
    .route({ method: 'GET', path: '/chat/{id}', tags: ['Chats'], summary: 'Get Chat' })
    .input(z.object({ id: z.string() }))
    .output(ChatSchema),
  deleteChatId: oc
    .route({ method: 'DELETE', path: '/chat/{id}', tags: ['Chats'], summary: 'Delete Chat' })
    .input(z.object({ id: z.string() }))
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
      z.xor([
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
      z.object({
        id: z.string().exactOptional(),
        status: z
          .enum(['scheduled', 'in-progress', 'ended', 'cancelled', 'archived'])
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(1000),
          )
          .exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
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
      z.object({
        id: z.string().exactOptional(),
        status: z
          .enum(['scheduled', 'in-progress', 'ended', 'cancelled', 'archived'])
          .exactOptional(),
        includeCounters: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(1000),
          )
          .exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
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
    .input(z.object({ id: z.uuid(), includeCounters: z.stringbool().exactOptional() }))
    .output(CampaignSummarySchema),
  deleteV2CampaignId: oc
    .route({
      method: 'DELETE',
      path: '/v2/campaign/{id}',
      tags: ['Campaigns'],
      summary: 'Delete Campaign',
    })
    .input(z.object({ id: z.uuid() }))
    .output(CampaignSchema),
  patchV2CampaignId: oc
    .route({
      method: 'PATCH',
      path: '/v2/campaign/{id}',
      tags: ['Campaigns'],
      summary: 'Update Campaign',
    })
    .input(
      z.object({
        id: z.uuid(),
        name: z
          .string()
          .meta({
            description: 'This is the name of the campaign. This is just for your own reference.',
          })
          .exactOptional(),
        assistantId: z
          .string()
          .meta({
            description:
              'This is the assistant ID that will be used for the campaign calls.\nCan only be updated if campaign is not in progress or has ended.',
          })
          .exactOptional(),
        workflowId: z
          .string()
          .meta({
            description:
              'This is the workflow ID that will be used for the campaign calls.\nCan only be updated if campaign is not in progress or has ended.',
          })
          .exactOptional(),
        squadId: z
          .string()
          .meta({
            description:
              'This is the squad ID that will be used for the campaign calls.\nCan only be updated if campaign is not in progress or has ended.',
          })
          .exactOptional(),
        phoneNumberId: z
          .string()
          .meta({
            description:
              'This is the phone number ID that will be used for the campaign calls.\nCan only be updated if campaign is not in progress or has ended.\nNote: `phoneNumberId` and `dialPlan` are mutually exclusive.',
          })
          .exactOptional(),
        dialPlan: z
          .array(DialPlanEntrySchema)
          .meta({
            description:
              'This is a list of dial entries, each specifying a phone number and the customers to call using that number. Can only be updated if campaign is not in progress or has ended. Note: phoneNumberId and dialPlan are mutually exclusive.',
          })
          .exactOptional(),
        schedulePlan: SchedulePlanSchema.meta({
          description:
            'This is the schedule plan for the campaign.\nCan only be updated if campaign is not in progress or has ended.',
        }).exactOptional(),
        status: z
          .enum(['ended', 'cancelled'])
          .meta({
            description:
              "Set to 'cancelled' to stop the campaign ('ended' is a V1 alias). Scheduled\ncalls are deleted; in-progress calls are allowed to finish.",
          })
          .exactOptional(),
      }),
    )
    .output(CampaignSchema),
  getCampaignId: oc
    .route({ method: 'GET', path: '/campaign/{id}', tags: ['Campaigns'], summary: 'Get Campaign' })
    .input(z.object({ id: z.uuid() }))
    .output(CampaignSchema),
  deleteCampaignId: oc
    .route({
      method: 'DELETE',
      path: '/campaign/{id}',
      tags: ['Campaigns'],
      summary: 'Delete Campaign',
    })
    .input(z.object({ id: z.uuid() }))
    .output(CampaignSchema),
  patchCampaignId: oc
    .route({
      method: 'PATCH',
      path: '/campaign/{id}',
      tags: ['Campaigns'],
      summary: 'Update Campaign',
    })
    .input(
      z.object({
        id: z.uuid(),
        name: z
          .string()
          .meta({
            description: 'This is the name of the campaign. This is just for your own reference.',
          })
          .exactOptional(),
        assistantId: z
          .string()
          .meta({
            description:
              'This is the assistant ID that will be used for the campaign calls.\nCan only be updated if campaign is not in progress or has ended.',
          })
          .exactOptional(),
        workflowId: z
          .string()
          .meta({
            description:
              'This is the workflow ID that will be used for the campaign calls.\nCan only be updated if campaign is not in progress or has ended.',
          })
          .exactOptional(),
        squadId: z
          .string()
          .meta({
            description:
              'This is the squad ID that will be used for the campaign calls.\nCan only be updated if campaign is not in progress or has ended.',
          })
          .exactOptional(),
        phoneNumberId: z
          .string()
          .meta({
            description:
              'This is the phone number ID that will be used for the campaign calls.\nCan only be updated if campaign is not in progress or has ended.\nNote: `phoneNumberId` and `dialPlan` are mutually exclusive.',
          })
          .exactOptional(),
        dialPlan: z
          .array(DialPlanEntrySchema)
          .meta({
            description:
              'This is a list of dial entries, each specifying a phone number and the customers to call using that number. Can only be updated if campaign is not in progress or has ended. Note: phoneNumberId and dialPlan are mutually exclusive.',
          })
          .exactOptional(),
        schedulePlan: SchedulePlanSchema.meta({
          description:
            'This is the schedule plan for the campaign.\nCan only be updated if campaign is not in progress or has ended.',
        }).exactOptional(),
        status: z
          .enum(['ended', 'cancelled'])
          .meta({
            description:
              "Set to 'cancelled' to stop the campaign ('ended' is a V1 alias). Scheduled\ncalls are deleted; in-progress calls are allowed to finish.",
          })
          .exactOptional(),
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
      z.object({
        id: z.uuid(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'contact.pending',
                'contact.dispatched',
                'contact.completed',
                'contact.failed',
                'contact.skipped',
                'contact.predial-failed',
              ]),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(1000),
          )
          .exactOptional(),
        sortBy: z.enum(['position', 'status']).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
      }),
    )
    .output(CampaignContactPaginatedResponseSchema),
  getSession: oc
    .route({ method: 'GET', path: '/session', tags: ['Sessions'], summary: 'List Sessions' })
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().max(40).exactOptional(),
        assistantId: z.string().exactOptional(),
        assistantIdAny: z
          .string()
          .meta({ examples: ['assistant-1,assistant-2,assistant-3'] })
          .exactOptional(),
        squadId: z.string().exactOptional(),
        workflowId: z.string().exactOptional(),
        numberE164CheckEnabled: z.stringbool().default(true).exactOptional(),
        extension: z
          .string()
          .max(10)
          .meta({ examples: [null] })
          .exactOptional(),
        assistantOverrides: z.any().exactOptional(),
        squadOverrides: z.any().exactOptional(),
        number: z.string().min(3).max(40).exactOptional(),
        sipUri: z.string().exactOptional(),
        email: z.string().max(40).exactOptional(),
        externalId: z.string().max(40).exactOptional(),
        customerNumberAny: z
          .string()
          .meta({ examples: ['+1234567890,+0987654321'] })
          .exactOptional(),
        idAny: z.string().exactOptional(),
        phoneNumberId: z.string().exactOptional(),
        phoneNumberIdAny: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(1000),
          )
          .exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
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
    .input(z.object({ id: z.uuid() }))
    .output(SessionSchema),
  deleteSessionId: oc
    .route({
      method: 'DELETE',
      path: '/session/{id}',
      tags: ['Sessions'],
      summary: 'Delete Session',
    })
    .input(z.object({ id: z.uuid() }))
    .output(SessionSchema),
  patchSessionId: oc
    .route({
      method: 'PATCH',
      path: '/session/{id}',
      tags: ['Sessions'],
      summary: 'Update Session',
    })
    .input(
      z.object({
        id: z.uuid(),
        name: z
          .string()
          .max(40)
          .meta({
            description: 'This is the new name for the session. Maximum length is 40 characters.',
          })
          .exactOptional(),
        status: z
          .enum(['active', 'completed'])
          .meta({ description: 'This is the new status for the session.' })
          .exactOptional(),
        expirationSeconds: z
          .number()
          .min(60)
          .max(2592000)
          .meta({
            description:
              'Session expiration time in seconds. Defaults to 24 hours (86400 seconds) if not set.',
            examples: [86400],
          })
          .exactOptional(),
        messages: z
          .array(
            z.xor([
              SystemMessageSchema,
              UserMessageSchema,
              AssistantMessageSchema,
              ToolMessageSchema,
              DeveloperMessageSchema,
            ]),
          )
          .meta({ description: 'This is the updated array of chat messages.' })
          .exactOptional(),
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
      z.object({
        assistantId: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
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
    .input(z.object({ assistantId: z.string() }))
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
      z.object({
        assistantId: z.string(),
        from: z.iso.datetime({ offset: true }),
        to: z.iso.datetime({ offset: true }),
        bucket: z.enum(['hour', 'day']).exactOptional(),
        structuredOutputIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()).max(5),
          )
          .exactOptional(),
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
    .input(z.object({ id: z.string() }))
    .output(TrafficAllocationSchema),
  getPhoneNumber: oc
    .route({
      method: 'GET',
      path: '/phone-number',
      tags: ['Phone Numbers'],
      summary: 'List Phone Numbers',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(1000),
          )
          .exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(
      z.array(
        z.xor([
          z.intersection(
            ByoPhoneNumberSchema,
            z.object({ provider: z.literal('byo-phone-number') }),
          ),
          z.intersection(TwilioPhoneNumberSchema, z.object({ provider: z.literal('twilio') })),
          z.intersection(VonagePhoneNumberSchema, z.object({ provider: z.literal('vonage') })),
          z.intersection(VapiPhoneNumberSchema, z.object({ provider: z.literal('vapi') })),
          z.intersection(TelnyxPhoneNumberSchema, z.object({ provider: z.literal('telnyx') })),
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
      z.xor([
        z.intersection(
          CreateByoPhoneNumberDTOSchema,
          z.object({ provider: z.literal('byo-phone-number') }),
        ),
        z.intersection(
          CreateTwilioPhoneNumberDTOSchema,
          z.object({ provider: z.literal('twilio') }),
        ),
        z.intersection(
          CreateVonagePhoneNumberDTOSchema,
          z.object({ provider: z.literal('vonage') }),
        ),
        z.intersection(CreateVapiPhoneNumberDTOSchema, z.object({ provider: z.literal('vapi') })),
        z.intersection(
          CreateTelnyxPhoneNumberDTOSchema,
          z.object({ provider: z.literal('telnyx') }),
        ),
      ]),
    )
    .output(
      z.xor([
        z.intersection(ByoPhoneNumberSchema, z.object({ provider: z.literal('byo-phone-number') })),
        z.intersection(TwilioPhoneNumberSchema, z.object({ provider: z.literal('twilio') })),
        z.intersection(VonagePhoneNumberSchema, z.object({ provider: z.literal('vonage') })),
        z.intersection(VapiPhoneNumberSchema, z.object({ provider: z.literal('vapi') })),
        z.intersection(TelnyxPhoneNumberSchema, z.object({ provider: z.literal('telnyx') })),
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
      z.object({
        search: z.string().max(100).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(1000),
          )
          .exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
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
    .input(z.object({ id: z.uuid() }))
    .output(
      z.xor([
        z.intersection(ByoPhoneNumberSchema, z.object({ provider: z.literal('byo-phone-number') })),
        z.intersection(TwilioPhoneNumberSchema, z.object({ provider: z.literal('twilio') })),
        z.intersection(VonagePhoneNumberSchema, z.object({ provider: z.literal('vonage') })),
        z.intersection(VapiPhoneNumberSchema, z.object({ provider: z.literal('vapi') })),
        z.intersection(TelnyxPhoneNumberSchema, z.object({ provider: z.literal('telnyx') })),
      ]),
    ),
  deletePhoneNumberId: oc
    .route({
      method: 'DELETE',
      path: '/phone-number/{id}',
      tags: ['Phone Numbers'],
      summary: 'Delete Phone Number',
    })
    .input(z.object({ id: z.uuid() }))
    .output(
      z.xor([
        z.intersection(ByoPhoneNumberSchema, z.object({ provider: z.literal('byo-phone-number') })),
        z.intersection(TwilioPhoneNumberSchema, z.object({ provider: z.literal('twilio') })),
        z.intersection(VonagePhoneNumberSchema, z.object({ provider: z.literal('vonage') })),
        z.intersection(VapiPhoneNumberSchema, z.object({ provider: z.literal('vapi') })),
        z.intersection(TelnyxPhoneNumberSchema, z.object({ provider: z.literal('telnyx') })),
      ]),
    ),
  patchPhoneNumberId: oc
    .route({
      method: 'PATCH',
      path: '/phone-number/{id}',
      tags: ['Phone Numbers'],
      summary: 'Update Phone Number',
    })
    .input(z.object({ id: z.uuid() }))
    .output(
      z.xor([
        z.intersection(ByoPhoneNumberSchema, z.object({ provider: z.literal('byo-phone-number') })),
        z.intersection(TwilioPhoneNumberSchema, z.object({ provider: z.literal('twilio') })),
        z.intersection(VonagePhoneNumberSchema, z.object({ provider: z.literal('vonage') })),
        z.intersection(VapiPhoneNumberSchema, z.object({ provider: z.literal('vapi') })),
        z.intersection(TelnyxPhoneNumberSchema, z.object({ provider: z.literal('telnyx') })),
      ]),
    ),
  getTool: oc
    .route({ method: 'GET', path: '/tool', tags: ['Tools'], summary: 'List Tools' })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(1000),
          )
          .exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(
      z.array(
        z.xor([
          z.intersection(ApiRequestToolSchema, z.object({ type: z.literal('apiRequest') })),
          z.intersection(CodeToolSchema, z.object({ type: z.literal('code') })),
          z.intersection(DtmfToolSchema, z.object({ type: z.literal('dtmf') })),
          z.intersection(EndCallToolSchema, z.object({ type: z.literal('endCall') })),
          z.intersection(FunctionToolSchema, z.object({ type: z.literal('function') })),
          z.intersection(KnowledgeBaseToolSchema, z.object({ type: z.literal('knowledgeBase') })),
          z.intersection(GhlToolSchema, z.object({ type: z.literal('GhlTool') })),
          z.intersection(TransferCallToolSchema, z.object({ type: z.literal('transferCall') })),
          z.intersection(HandoffToolSchema, z.object({ type: z.literal('handoff') })),
          z.intersection(BashToolSchema, z.object({ type: z.literal('bash') })),
          z.intersection(ComputerToolSchema, z.object({ type: z.literal('computer') })),
          z.intersection(TextEditorToolSchema, z.object({ type: z.literal('textEditor') })),
          z.intersection(QueryToolSchema, z.object({ type: z.literal('query') })),
          z.intersection(
            GoogleCalendarCreateEventToolSchema,
            z.object({ type: z.literal('google.calendar.event.create') }),
          ),
          z.intersection(
            GoogleSheetsRowAppendToolSchema,
            z.object({ type: z.literal('google.sheets.row.append') }),
          ),
          z.intersection(
            GoogleCalendarCheckAvailabilityToolSchema,
            z.object({ type: z.literal('google.calendar.availability.check') }),
          ),
          z.intersection(
            SlackSendMessageToolSchema,
            z.object({ type: z.literal('slack.message.send') }),
          ),
          z.intersection(SmsToolSchema, z.object({ type: z.literal('sms') })),
          z.intersection(McpToolSchema, z.object({ type: z.literal('mcp') })),
          z.intersection(
            GoHighLevelCalendarAvailabilityToolSchema,
            z.object({ type: z.literal('gohighlevel.calendar.availability.check') }),
          ),
          z.intersection(
            GoHighLevelCalendarEventCreateToolSchema,
            z.object({ type: z.literal('gohighlevel.calendar.event.create') }),
          ),
          z.intersection(
            GoHighLevelContactCreateToolSchema,
            z.object({ type: z.literal('gohighlevel.contact.create') }),
          ),
          z.intersection(
            GoHighLevelContactGetToolSchema,
            z.object({ type: z.literal('gohighlevel.contact.get') }),
          ),
          z.intersection(SipRequestToolSchema, z.object({ type: z.literal('sipRequest') })),
          z.intersection(VoicemailToolSchema, z.object({ type: z.literal('voicemail') })),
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
      z.xor([
        z.intersection(CreateApiRequestToolDTOSchema, z.object({ type: z.literal('apiRequest') })),
        z.intersection(CreateCodeToolDTOSchema, z.object({ type: z.literal('CreateCodeToolDTO') })),
        z.intersection(CreateDtmfToolDTOSchema, z.object({ type: z.literal('dtmf') })),
        z.intersection(CreateEndCallToolDTOSchema, z.object({ type: z.literal('endCall') })),
        z.intersection(CreateFunctionToolDTOSchema, z.object({ type: z.literal('function') })),
        z.intersection(
          CreateTransferCallToolDTOSchema,
          z.object({ type: z.literal('transferCall') }),
        ),
        z.intersection(CreateHandoffToolDTOSchema, z.object({ type: z.literal('handoff') })),
        z.intersection(CreateBashToolDTOSchema, z.object({ type: z.literal('bash') })),
        z.intersection(CreateComputerToolDTOSchema, z.object({ type: z.literal('computer') })),
        z.intersection(CreateTextEditorToolDTOSchema, z.object({ type: z.literal('textEditor') })),
        z.intersection(CreateQueryToolDTOSchema, z.object({ type: z.literal('query') })),
        z.intersection(
          CreateGoogleCalendarCreateEventToolDTOSchema,
          z.object({ type: z.literal('google.calendar.event.create') }),
        ),
        z.intersection(
          CreateGoogleSheetsRowAppendToolDTOSchema,
          z.object({ type: z.literal('google.sheets.row.append') }),
        ),
        z.intersection(
          CreateGoogleCalendarCheckAvailabilityToolDTOSchema,
          z.object({ type: z.literal('google.calendar.availability.check') }),
        ),
        z.intersection(
          CreateSlackSendMessageToolDTOSchema,
          z.object({ type: z.literal('slack.message.send') }),
        ),
        z.intersection(CreateSmsToolDTOSchema, z.object({ type: z.literal('sms') })),
        z.intersection(CreateMcpToolDTOSchema, z.object({ type: z.literal('mcp') })),
        z.intersection(
          CreateGoHighLevelCalendarAvailabilityToolDTOSchema,
          z.object({ type: z.literal('gohighlevel.calendar.availability.check') }),
        ),
        z.intersection(
          CreateGoHighLevelCalendarEventCreateToolDTOSchema,
          z.object({ type: z.literal('gohighlevel.calendar.event.create') }),
        ),
        z.intersection(
          CreateGoHighLevelContactCreateToolDTOSchema,
          z.object({ type: z.literal('gohighlevel.contact.create') }),
        ),
        z.intersection(
          CreateGoHighLevelContactGetToolDTOSchema,
          z.object({ type: z.literal('gohighlevel.contact.get') }),
        ),
        z.intersection(CreateSipRequestToolDTOSchema, z.object({ type: z.literal('sipRequest') })),
        z.intersection(CreateVoicemailToolDTOSchema, z.object({ type: z.literal('voicemail') })),
      ]),
    )
    .output(
      z.xor([
        z.intersection(ApiRequestToolSchema, z.object({ type: z.literal('apiRequest') })),
        z.intersection(CodeToolSchema, z.object({ type: z.literal('code') })),
        z.intersection(DtmfToolSchema, z.object({ type: z.literal('dtmf') })),
        z.intersection(EndCallToolSchema, z.object({ type: z.literal('endCall') })),
        z.intersection(FunctionToolSchema, z.object({ type: z.literal('function') })),
        z.intersection(KnowledgeBaseToolSchema, z.object({ type: z.literal('knowledgeBase') })),
        z.intersection(GhlToolSchema, z.object({ type: z.literal('GhlTool') })),
        z.intersection(TransferCallToolSchema, z.object({ type: z.literal('transferCall') })),
        z.intersection(HandoffToolSchema, z.object({ type: z.literal('handoff') })),
        z.intersection(BashToolSchema, z.object({ type: z.literal('bash') })),
        z.intersection(ComputerToolSchema, z.object({ type: z.literal('computer') })),
        z.intersection(TextEditorToolSchema, z.object({ type: z.literal('textEditor') })),
        z.intersection(QueryToolSchema, z.object({ type: z.literal('query') })),
        z.intersection(
          GoogleCalendarCreateEventToolSchema,
          z.object({ type: z.literal('google.calendar.event.create') }),
        ),
        z.intersection(
          GoogleSheetsRowAppendToolSchema,
          z.object({ type: z.literal('google.sheets.row.append') }),
        ),
        z.intersection(
          GoogleCalendarCheckAvailabilityToolSchema,
          z.object({ type: z.literal('google.calendar.availability.check') }),
        ),
        z.intersection(
          SlackSendMessageToolSchema,
          z.object({ type: z.literal('slack.message.send') }),
        ),
        z.intersection(SmsToolSchema, z.object({ type: z.literal('sms') })),
        z.intersection(McpToolSchema, z.object({ type: z.literal('mcp') })),
        z.intersection(
          GoHighLevelCalendarAvailabilityToolSchema,
          z.object({ type: z.literal('gohighlevel.calendar.availability.check') }),
        ),
        z.intersection(
          GoHighLevelCalendarEventCreateToolSchema,
          z.object({ type: z.literal('gohighlevel.calendar.event.create') }),
        ),
        z.intersection(
          GoHighLevelContactCreateToolSchema,
          z.object({ type: z.literal('gohighlevel.contact.create') }),
        ),
        z.intersection(
          GoHighLevelContactGetToolSchema,
          z.object({ type: z.literal('gohighlevel.contact.get') }),
        ),
        z.intersection(SipRequestToolSchema, z.object({ type: z.literal('sipRequest') })),
        z.intersection(VoicemailToolSchema, z.object({ type: z.literal('voicemail') })),
      ]),
    ),
  getToolId: oc
    .route({ method: 'GET', path: '/tool/{id}', tags: ['Tools'], summary: 'Get Tool' })
    .input(z.object({ id: z.uuid() }))
    .output(
      z.xor([
        z.intersection(ApiRequestToolSchema, z.object({ type: z.literal('apiRequest') })),
        z.intersection(CodeToolSchema, z.object({ type: z.literal('code') })),
        z.intersection(DtmfToolSchema, z.object({ type: z.literal('dtmf') })),
        z.intersection(EndCallToolSchema, z.object({ type: z.literal('endCall') })),
        z.intersection(FunctionToolSchema, z.object({ type: z.literal('function') })),
        z.intersection(KnowledgeBaseToolSchema, z.object({ type: z.literal('knowledgeBase') })),
        z.intersection(GhlToolSchema, z.object({ type: z.literal('GhlTool') })),
        z.intersection(TransferCallToolSchema, z.object({ type: z.literal('transferCall') })),
        z.intersection(HandoffToolSchema, z.object({ type: z.literal('handoff') })),
        z.intersection(BashToolSchema, z.object({ type: z.literal('bash') })),
        z.intersection(ComputerToolSchema, z.object({ type: z.literal('computer') })),
        z.intersection(TextEditorToolSchema, z.object({ type: z.literal('textEditor') })),
        z.intersection(QueryToolSchema, z.object({ type: z.literal('query') })),
        z.intersection(
          GoogleCalendarCreateEventToolSchema,
          z.object({ type: z.literal('google.calendar.event.create') }),
        ),
        z.intersection(
          GoogleSheetsRowAppendToolSchema,
          z.object({ type: z.literal('google.sheets.row.append') }),
        ),
        z.intersection(
          GoogleCalendarCheckAvailabilityToolSchema,
          z.object({ type: z.literal('google.calendar.availability.check') }),
        ),
        z.intersection(
          SlackSendMessageToolSchema,
          z.object({ type: z.literal('slack.message.send') }),
        ),
        z.intersection(SmsToolSchema, z.object({ type: z.literal('sms') })),
        z.intersection(McpToolSchema, z.object({ type: z.literal('mcp') })),
        z.intersection(
          GoHighLevelCalendarAvailabilityToolSchema,
          z.object({ type: z.literal('gohighlevel.calendar.availability.check') }),
        ),
        z.intersection(
          GoHighLevelCalendarEventCreateToolSchema,
          z.object({ type: z.literal('gohighlevel.calendar.event.create') }),
        ),
        z.intersection(
          GoHighLevelContactCreateToolSchema,
          z.object({ type: z.literal('gohighlevel.contact.create') }),
        ),
        z.intersection(
          GoHighLevelContactGetToolSchema,
          z.object({ type: z.literal('gohighlevel.contact.get') }),
        ),
        z.intersection(SipRequestToolSchema, z.object({ type: z.literal('sipRequest') })),
        z.intersection(VoicemailToolSchema, z.object({ type: z.literal('voicemail') })),
      ]),
    ),
  deleteToolId: oc
    .route({ method: 'DELETE', path: '/tool/{id}', tags: ['Tools'], summary: 'Delete Tool' })
    .input(z.object({ id: z.uuid() }))
    .output(
      z.xor([
        z.intersection(ApiRequestToolSchema, z.object({ type: z.literal('apiRequest') })),
        z.intersection(CodeToolSchema, z.object({ type: z.literal('code') })),
        z.intersection(DtmfToolSchema, z.object({ type: z.literal('dtmf') })),
        z.intersection(EndCallToolSchema, z.object({ type: z.literal('endCall') })),
        z.intersection(FunctionToolSchema, z.object({ type: z.literal('function') })),
        z.intersection(KnowledgeBaseToolSchema, z.object({ type: z.literal('knowledgeBase') })),
        z.intersection(GhlToolSchema, z.object({ type: z.literal('GhlTool') })),
        z.intersection(TransferCallToolSchema, z.object({ type: z.literal('transferCall') })),
        z.intersection(HandoffToolSchema, z.object({ type: z.literal('handoff') })),
        z.intersection(BashToolSchema, z.object({ type: z.literal('bash') })),
        z.intersection(ComputerToolSchema, z.object({ type: z.literal('computer') })),
        z.intersection(TextEditorToolSchema, z.object({ type: z.literal('textEditor') })),
        z.intersection(QueryToolSchema, z.object({ type: z.literal('query') })),
        z.intersection(
          GoogleCalendarCreateEventToolSchema,
          z.object({ type: z.literal('google.calendar.event.create') }),
        ),
        z.intersection(
          GoogleSheetsRowAppendToolSchema,
          z.object({ type: z.literal('google.sheets.row.append') }),
        ),
        z.intersection(
          GoogleCalendarCheckAvailabilityToolSchema,
          z.object({ type: z.literal('google.calendar.availability.check') }),
        ),
        z.intersection(
          SlackSendMessageToolSchema,
          z.object({ type: z.literal('slack.message.send') }),
        ),
        z.intersection(SmsToolSchema, z.object({ type: z.literal('sms') })),
        z.intersection(McpToolSchema, z.object({ type: z.literal('mcp') })),
        z.intersection(
          GoHighLevelCalendarAvailabilityToolSchema,
          z.object({ type: z.literal('gohighlevel.calendar.availability.check') }),
        ),
        z.intersection(
          GoHighLevelCalendarEventCreateToolSchema,
          z.object({ type: z.literal('gohighlevel.calendar.event.create') }),
        ),
        z.intersection(
          GoHighLevelContactCreateToolSchema,
          z.object({ type: z.literal('gohighlevel.contact.create') }),
        ),
        z.intersection(
          GoHighLevelContactGetToolSchema,
          z.object({ type: z.literal('gohighlevel.contact.get') }),
        ),
        z.intersection(SipRequestToolSchema, z.object({ type: z.literal('sipRequest') })),
        z.intersection(VoicemailToolSchema, z.object({ type: z.literal('voicemail') })),
      ]),
    ),
  patchToolId: oc
    .route({ method: 'PATCH', path: '/tool/{id}', tags: ['Tools'], summary: 'Update Tool' })
    .input(z.object({ id: z.uuid() }))
    .output(
      z.xor([
        z.intersection(ApiRequestToolSchema, z.object({ type: z.literal('apiRequest') })),
        z.intersection(CodeToolSchema, z.object({ type: z.literal('code') })),
        z.intersection(DtmfToolSchema, z.object({ type: z.literal('dtmf') })),
        z.intersection(EndCallToolSchema, z.object({ type: z.literal('endCall') })),
        z.intersection(FunctionToolSchema, z.object({ type: z.literal('function') })),
        z.intersection(KnowledgeBaseToolSchema, z.object({ type: z.literal('knowledgeBase') })),
        z.intersection(GhlToolSchema, z.object({ type: z.literal('GhlTool') })),
        z.intersection(TransferCallToolSchema, z.object({ type: z.literal('transferCall') })),
        z.intersection(HandoffToolSchema, z.object({ type: z.literal('handoff') })),
        z.intersection(BashToolSchema, z.object({ type: z.literal('bash') })),
        z.intersection(ComputerToolSchema, z.object({ type: z.literal('computer') })),
        z.intersection(TextEditorToolSchema, z.object({ type: z.literal('textEditor') })),
        z.intersection(QueryToolSchema, z.object({ type: z.literal('query') })),
        z.intersection(
          GoogleCalendarCreateEventToolSchema,
          z.object({ type: z.literal('google.calendar.event.create') }),
        ),
        z.intersection(
          GoogleSheetsRowAppendToolSchema,
          z.object({ type: z.literal('google.sheets.row.append') }),
        ),
        z.intersection(
          GoogleCalendarCheckAvailabilityToolSchema,
          z.object({ type: z.literal('google.calendar.availability.check') }),
        ),
        z.intersection(
          SlackSendMessageToolSchema,
          z.object({ type: z.literal('slack.message.send') }),
        ),
        z.intersection(SmsToolSchema, z.object({ type: z.literal('sms') })),
        z.intersection(McpToolSchema, z.object({ type: z.literal('mcp') })),
        z.intersection(
          GoHighLevelCalendarAvailabilityToolSchema,
          z.object({ type: z.literal('gohighlevel.calendar.availability.check') }),
        ),
        z.intersection(
          GoHighLevelCalendarEventCreateToolSchema,
          z.object({ type: z.literal('gohighlevel.calendar.event.create') }),
        ),
        z.intersection(
          GoHighLevelContactCreateToolSchema,
          z.object({ type: z.literal('gohighlevel.contact.create') }),
        ),
        z.intersection(
          GoHighLevelContactGetToolSchema,
          z.object({ type: z.literal('gohighlevel.contact.get') }),
        ),
        z.intersection(SipRequestToolSchema, z.object({ type: z.literal('sipRequest') })),
        z.intersection(VoicemailToolSchema, z.object({ type: z.literal('voicemail') })),
      ]),
    ),
  getFile: oc
    .route({ method: 'GET', path: '/file', tags: ['Files'], summary: 'List Files' })
    .input(
      z.object({
        purpose: z.enum(['assistant', 'composer-attachment', 'knowledge-base-v2']).exactOptional(),
      }),
    )
    .output(z.array(FileSchema)),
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
    .input(z.object({ id: z.uuid() }))
    .output(FileSchema),
  deleteFileId: oc
    .route({ method: 'DELETE', path: '/file/{id}', tags: ['Files'], summary: 'Delete File' })
    .input(z.object({ id: z.uuid() }))
    .output(FileSchema),
  patchFileId: oc
    .route({ method: 'PATCH', path: '/file/{id}', tags: ['Files'], summary: 'Update File' })
    .input(
      z.object({
        id: z.uuid(),
        name: z
          .string()
          .min(1)
          .max(40)
          .meta({
            description: 'This is the name of the file. This is just for your own reference.',
          })
          .exactOptional(),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(1000),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(KnowledgeBaseV2Schema)),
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
    .input(z.object({ id: z.uuid() }))
    .output(z.array(KnowledgeBaseV2FileSchema)),
  postV2KnowledgeBaseIdFile: oc
    .route({
      method: 'POST',
      path: '/v2/knowledge-base/{id}/file',
      tags: ['Knowledge Bases V2'],
      summary: 'Attach and ingest a file',
      successStatus: 201,
    })
    .input(z.object({ id: z.uuid(), fileId: z.string() }))
    .output(KnowledgeBaseV2FileSchema),
  deleteV2KnowledgeBaseIdFileFileId: oc
    .route({
      method: 'DELETE',
      path: '/v2/knowledge-base/{id}/file/{fileId}',
      tags: ['Knowledge Bases V2'],
      summary: 'Detach a file',
    })
    .input(z.object({ id: z.uuid(), fileId: z.uuid() }))
    .output(KnowledgeBaseV2FileSchema),
  postV2KnowledgeBaseIdFileFileIdRetry: oc
    .route({
      method: 'POST',
      path: '/v2/knowledge-base/{id}/file/{fileId}/retry',
      tags: ['Knowledge Bases V2'],
      summary: 'Retry indexing a failed file',
      successStatus: 201,
    })
    .input(z.object({ id: z.uuid(), fileId: z.uuid() }))
    .output(KnowledgeBaseV2FileSchema),
  getV2KnowledgeBaseId: oc
    .route({
      method: 'GET',
      path: '/v2/knowledge-base/{id}',
      tags: ['Knowledge Bases V2'],
      summary: 'Get a Knowledge Base V2',
    })
    .input(z.object({ id: z.uuid() }))
    .output(KnowledgeBaseV2WithFilesSchema),
  deleteV2KnowledgeBaseId: oc
    .route({
      method: 'DELETE',
      path: '/v2/knowledge-base/{id}',
      tags: ['Knowledge Bases V2'],
      summary: 'Delete a Knowledge Base V2',
    })
    .input(z.object({ id: z.uuid() }))
    .output(KnowledgeBaseV2Schema),
  patchV2KnowledgeBaseId: oc
    .route({
      method: 'PATCH',
      path: '/v2/knowledge-base/{id}',
      tags: ['Knowledge Bases V2'],
      summary: 'Update a Knowledge Base V2',
    })
    .input(
      z.object({
        id: z.uuid(),
        name: z.string().min(1).max(80).exactOptional(),
        description: z.string().max(1000).nullable().exactOptional(),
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(1000),
          )
          .exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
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
    .input(z.object({ id: z.uuid() }))
    .output(StructuredOutputSchema),
  deleteStructuredOutputId: oc
    .route({
      method: 'DELETE',
      path: '/structured-output/{id}',
      tags: ['Structured Outputs'],
      summary: 'Delete Structured Output',
    })
    .input(z.object({ id: z.uuid() }))
    .output(StructuredOutputSchema),
  patchStructuredOutputId: oc
    .route({
      method: 'PATCH',
      path: '/structured-output/{id}',
      tags: ['Structured Outputs'],
      summary: 'Update Structured Output',
    })
    .input(
      z.object({
        id: z.uuid(),
        schemaOverride: z.string(),
        type: z
          .enum(['ai', 'regex'])
          .meta({
            description:
              "This is the type of structured output.\n\n- 'ai': Uses an LLM to extract structured data from the conversation (default).\n- 'regex': Uses a regex pattern to extract data from the transcript without an LLM.",
          })
          .exactOptional(),
        regex: z
          .string()
          .min(1)
          .max(1000)
          .meta({
            description:
              "This is the regex pattern to match against the transcript.\n\nSimulation evaluations use a canonical transcript built from recorded messages:\nUser: and AI: dialogue, AI: tool_calls: JSON name/arguments records, and\nAI: tool_call_results: JSON results. System messages are excluded. These\nfixed labels apply even when custom artifact transcript labels are configured.\nTool payloads participate in first-match and all-match extraction in event order.\nAn empty message array falls back to the supplied transcript verbatim.\nProduction-call extraction and call preview use their existing transcripts,\nso previewing the same output on a simulation's call can return a different result.\n\nOnly used when type is 'regex'. Supports both raw patterns (e.g. '\\d+') and\nregex literal format (e.g. '/\\d+/gi'). Uses RE2 syntax for safety.\n\nThe result depends on the schema type:\n- boolean: true if the pattern matches, false otherwise\n- string: the first match or first capture group\n- number/integer: the first match parsed as a number\n- array: all matches",
          })
          .exactOptional(),
        compliancePlan: ComplianceOverrideSchema.meta({
          description:
            'Compliance configuration for this output. Only enable overrides if no sensitive data will be stored.',
          examples: [{ forceStoreOnHipaaEnabled: false }],
        }).exactOptional(),
        conditions: z
          .array(
            z.xor([
              MinMessagesConditionSchema,
              MinCallDurationConditionSchema,
              EndedReasonConditionSchema,
            ]),
          )
          .nullable()
          .meta({
            description:
              'These are the conditions that gate the execution of this structured output. Every condition must pass for the structured output to run (AND semantics). When omitted or empty, no user-defined conditions gate this output. Send null to clear a previously saved gate.',
            examples: [
              [
                { type: 'minMessages', count: 4 },
                { type: 'minCallDuration', seconds: 10 },
              ],
            ],
          })
          .exactOptional(),
        model: z
          .xor([
            WorkflowOpenAIModelSchema,
            WorkflowAnthropicModelSchema,
            WorkflowAnthropicBedrockModelSchema,
            WorkflowGoogleModelSchema,
            WorkflowCustomModelSchema,
          ])
          .meta({
            description:
              "This is the model that will be used to extract the structured output.\n\nTo provide your own custom system and user prompts for structured output extraction, populate the messages array with your system and user messages. You can specify liquid templating in your system and user messages.\nFor text extraction, you must reference 'transcript', 'messages', or 'messagesWithConfidence' with the `{{}}` syntax to access the conversation history.\nIn structured outputs, `{{messages}}` includes conversation text and tool calls/results but omits caller transcription-confidence fields. Text extraction can use `{{messagesWithConfidence}}` when the output needs the original message history with transcription confidence. These variables also apply in structured-output schema descriptions. Audio-targeted (`messages-with-audio`) extraction ignores custom messages. Stored call artifacts and API messages retain their confidence data.\nBetween the system or user messages, you must reference a variation of the structured output with the `{{}}` syntax to access the structured output definition.\ni.e.:\n`{{structuredOutput}}`\n`{{structuredOutput.name}}`\n`{{structuredOutput.description}}`\n`{{structuredOutput.schema}}`\n\nIf model is not specified, GPT-4.1 will be used by default for extraction, utilizing default system and user prompts.\nIf messages or required fields are not specified, the default system and user prompts will be used.",
          })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .max(40)
          .meta({ description: 'This is the name of the structured output.' })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'This is the description of what the structured output extracts.\n\nUse this to provide context about what data will be extracted and how it will be used.',
          })
          .exactOptional(),
        assistantIds: z
          .array(z.string())
          .meta({
            description:
              "These are the assistant IDs that this structured output is linked to.\n\nWhen linked to assistants, this structured output will be available for extraction during those assistant's calls.",
          })
          .exactOptional(),
        workflowIds: z
          .array(z.string())
          .meta({
            description:
              "These are the workflow IDs that this structured output is linked to.\n\nWhen linked to workflows, this structured output will be available for extraction during those workflow's execution.",
          })
          .exactOptional(),
        schema: JsonSchemaSchema.meta({
          description:
            'This is the JSON Schema definition for the structured output.\n\nDefines the structure and validation rules for the data that will be extracted. Supports all JSON Schema features including:\n- Objects and nested properties\n- Arrays and array validation\n- String, number, boolean, and null types\n- Enums and const values\n- Validation constraints (min/max, patterns, etc.)\n- Composition with allOf, anyOf, oneOf',
        }).exactOptional(),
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
      z.xor([
        z.intersection(
          StructuredOutputRunPreviewResponseSchema,
          z.record(z.string(), StructuredOutputRunResultSchema),
        ),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(1000),
          )
          .exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(z.array(PersonalitySchema)),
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
    .input(z.object({ id: z.uuid() }))
    .output(PersonalitySchema),
  deleteEvalSimulationPersonalityId: oc
    .route({
      method: 'DELETE',
      path: '/eval/simulation/personality/{id}',
      tags: ['Simulation Personalities'],
      summary: 'Delete Personality',
    })
    .input(z.object({ id: z.uuid() }))
    .output(PersonalitySchema),
  patchEvalSimulationPersonalityId: oc
    .route({
      method: 'PATCH',
      path: '/eval/simulation/personality/{id}',
      tags: ['Simulation Personalities'],
      summary: 'Update Personality',
    })
    .input(
      z.object({
        id: z.uuid(),
        name: z
          .string()
          .max(80)
          .meta({ description: 'This is the name of the personality.' })
          .exactOptional(),
        assistant: TransientAssistantDTOSchema.meta({
          description:
            'Complete assistant replacement. Omitted credentials and redacted server secrets are preserved when their endpoint URL is unchanged. Send credentials: [] to clear credentials; omit a server container to remove it.',
        }).exactOptional(),
        path: z
          .string()
          .regex(/\/^[a-zA-Z0-9][a-zA-Z0-9._-]*(?:\/[a-zA-Z0-9][a-zA-Z0-9._-]*){0,2}$\//)
          .max(255)
          .nullable()
          .meta({
            description:
              'Optional folder path for organizing personalities.\nSupports up to 3 levels (e.g., "dept/feature/variant").\nSet to null to remove from folder.',
          })
          .exactOptional(),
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
      z.object({
        idAny: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(1000),
          )
          .exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(z.array(ScenarioSchema)),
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
    .input(z.object({ id: z.uuid() }))
    .output(ScenarioSchema),
  deleteEvalSimulationScenarioId: oc
    .route({
      method: 'DELETE',
      path: '/eval/simulation/scenario/{id}',
      tags: ['Simulation Scenarios'],
      summary: 'Delete Scenario',
    })
    .input(z.object({ id: z.uuid() }))
    .output(ScenarioSchema),
  patchEvalSimulationScenarioId: oc
    .route({
      method: 'PATCH',
      path: '/eval/simulation/scenario/{id}',
      tags: ['Simulation Scenarios'],
      summary: 'Update Scenario',
    })
    .input(
      z.object({
        id: z.uuid(),
        name: z
          .string()
          .max(80)
          .meta({ description: 'This is the name of the scenario.' })
          .exactOptional(),
        instructions: z
          .string()
          .max(10000)
          .meta({
            description:
              'This is the script/instructions for the tester to follow during the simulation.',
          })
          .exactOptional(),
        evaluations: z
          .array(EvaluationPlanItemSchema)
          .meta({
            description:
              'This is the evaluation plan for the simulation.\nEach item defines a structured output to extract, or with `transcriptReplay` a built-in metric, and evaluates it\nagainst an expected value.',
          })
          .exactOptional(),
        hooks: z
          .array(z.xor([SimulationHookCallStartedSchema, SimulationHookCallEndedSchema]))
          .meta({ description: 'Hooks to run on simulation lifecycle events' })
          .exactOptional(),
        targetOverrides: AssistantOverridesSchema.meta({
          description:
            'Complete override replacement. Omitted credentials and redacted server secrets are preserved when their endpoint URL is unchanged. Send credentials: [] to clear credentials; omit a server container to remove it.',
          examples: [{ variableValues: { customerName: 'Alice', orderId: '12345' } }],
        }).exactOptional(),
        toolMocks: z.array(ScenarioToolMockSchema).exactOptional(),
        latencyExpectations: z
          .array(LatencyExpectationSchema)
          .max(20)
          .meta({
            description:
              'Latency ceilings for voice simulations. Omit to leave unchanged; send an\nempty array to remove all latency expectations.',
          })
          .exactOptional(),
        transcriptReplay: TranscriptReplaySchema.nullable()
          .meta({
            description:
              'Transcript replay settings. Omit to leave unchanged; send null to turn the\nscenario back into a normal simulation, which then needs instructions and\nat least one evaluation. Turning a scenario into a replay needs\n`evaluations: []` in the same request.',
          })
          .exactOptional(),
        path: z
          .string()
          .regex(/\/^[a-zA-Z0-9][a-zA-Z0-9._-]*(?:\/[a-zA-Z0-9][a-zA-Z0-9._-]*){0,2}$\//)
          .max(255)
          .nullable()
          .meta({
            description:
              'Optional folder path for organizing scenarios.\nSupports up to 3 levels (e.g., "dept/feature/variant").\nSet to null to remove from folder.',
          })
          .exactOptional(),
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
      z.object({
        suiteId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.uuid())
              .max(100)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        status: z.enum(['queued', 'running', 'ended']).exactOptional(),
        filterStatus: z.enum(['passed', 'failed', 'running']).exactOptional(),
        targetType: z.enum(['assistant', 'squad']).exactOptional(),
        targetId: z.uuid().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(1000),
          )
          .exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(z.xor([z.array(SimulationRunSchema), SimulationRunsPaginatedResponseSchema])),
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
    .input(z.object({ id: z.uuid() }))
    .output(SimulationRunSchema),
  patchEvalSimulationRunId: oc
    .route({
      method: 'PATCH',
      path: '/eval/simulation/run/{id}',
      tags: ['Simulation Runs'],
      summary: 'Cancel Simulation Run',
    })
    .input(z.object({ id: z.uuid() }))
    .output(SimulationRunSchema),
  getEvalSimulationRunIdItem: oc
    .route({
      method: 'GET',
      path: '/eval/simulation/run/{id}/item',
      tags: ['Simulation Runs', 'Simulation Run Items'],
      summary: 'List Simulation Run Items',
    })
    .input(
      z.object({
        id: z.uuid(),
        simulationId: z.uuid().exactOptional(),
        runId: z.uuid().exactOptional(),
        status: z
          .enum(['queued', 'running', 'evaluating', 'passed', 'failed', 'canceled'])
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(1000),
          )
          .exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(z.xor([z.array(SimulationRunItemSchema), SimulationRunItemsPaginatedResponseSchema])),
  getEvalSimulationRunIdItemItemId: oc
    .route({
      method: 'GET',
      path: '/eval/simulation/run/{id}/item/{itemId}',
      tags: ['Simulation Runs', 'Simulation Run Items'],
      summary: 'Get Simulation Run Item',
    })
    .input(z.object({ id: z.string(), itemId: z.string() }))
    .output(SimulationRunItemSchema),
  patchEvalSimulationRunIdItemItemId: oc
    .route({
      method: 'PATCH',
      path: '/eval/simulation/run/{id}/item/{itemId}',
      tags: ['Simulation Runs', 'Simulation Run Items'],
      summary: 'Cancel Simulation Run Item',
    })
    .input(z.object({ id: z.string(), itemId: z.string() }))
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
      z.object({
        id: z.string(),
        itemId: z.string(),
        force: z.string(),
        persist: z.string().exactOptional(),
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
      z.object({
        assistantId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.uuid())
              .max(100)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        squadId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.uuid())
              .max(100)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(1000),
          )
          .exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(z.xor([z.array(SimulationSuiteSchema), SimulationSuitesPaginatedResponseSchema])),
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
    .input(z.object({ id: z.uuid() }))
    .output(SimulationSuiteSchema),
  getEvalSimulationSuiteId: oc
    .route({
      method: 'GET',
      path: '/eval/simulation/suite/{id}',
      tags: ['Simulation Suites'],
      summary: 'Get Simulation Suite',
    })
    .input(z.object({ id: z.uuid() }))
    .output(SimulationSuiteSchema),
  deleteEvalSimulationSuiteId: oc
    .route({
      method: 'DELETE',
      path: '/eval/simulation/suite/{id}',
      tags: ['Simulation Suites'],
      summary: 'Delete Simulation Suite',
    })
    .input(z.object({ id: z.uuid() }))
    .output(SimulationSuiteSchema),
  patchEvalSimulationSuiteId: oc
    .route({
      method: 'PATCH',
      path: '/eval/simulation/suite/{id}',
      tags: ['Simulation Suites'],
      summary: 'Update Simulation Suite',
    })
    .input(
      z.object({
        id: z.uuid(),
        name: z
          .string()
          .max(80)
          .meta({ description: 'This is the name of the simulation suite.' })
          .exactOptional(),
        slackWebhookUrl: z
          .string()
          .meta({ description: 'This is the Slack webhook URL for notifications.' })
          .exactOptional(),
        simulationIds: z
          .array(z.string())
          .meta({
            description:
              'This is the list of simulation IDs to include in the suite (replaces existing).',
          })
          .exactOptional(),
        targetAssignments: z
          .array(SimulationSuiteTargetAssignmentSchema)
          .meta({ description: 'Optional assistant or squad assignments (replaces existing).' })
          .exactOptional(),
        path: z
          .string()
          .regex(/\/^[a-zA-Z0-9][a-zA-Z0-9._-]*(?:\/[a-zA-Z0-9][a-zA-Z0-9._-]*){0,2}$\//)
          .max(255)
          .nullable()
          .meta({
            description:
              'Optional folder path for organizing simulation suites.\nSupports up to 3 levels (e.g., "dept/feature/variant").\nSet to null to remove from folder.',
          })
          .exactOptional(),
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
      z.object({
        suiteId: z.string(),
        patchKey: z
          .string()
          .min(1)
          .max(200)
          .meta({
            description:
              'A new key for each edit. Replaying an applied key changes nothing and returns the current suite. A suite remembers its last 50 keys, so never reuse one.',
          }),
        removeSimulationIds: z
          .array(z.uuid())
          .max(100)
          .meta({
            description: 'Simulations to take out of the suite. They are unlinked, not deleted.',
          })
          .exactOptional(),
        edits: z
          .array(SimulationOnboardingSuiteEditDTOSchema)
          .max(10)
          .meta({
            description:
              'Simulations to rewrite in place, at most one edit per simulation: put every change for a simulation in one instruction.',
          })
          .exactOptional(),
        retryFailed: z
          .boolean()
          .meta({
            description:
              'Regenerate the scenarios that failed or did not fit when the suite was generated.',
          })
          .exactOptional(),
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
      z.object({
        idAny: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        standaloneOnly: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(1000),
          )
          .exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(z.array(SimulationSchema)),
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
    .input(z.object({ id: z.uuid() }))
    .output(SimulationSchema),
  deleteEvalSimulationId: oc
    .route({
      method: 'DELETE',
      path: '/eval/simulation/{id}',
      tags: ['Simulations'],
      summary: 'Delete Simulation',
    })
    .input(z.object({ id: z.uuid() }))
    .output(SimulationSchema),
  patchEvalSimulationId: oc
    .route({
      method: 'PATCH',
      path: '/eval/simulation/{id}',
      tags: ['Simulations'],
      summary: 'Update Simulation',
    })
    .input(
      z.object({
        id: z.uuid(),
        name: z
          .string()
          .max(80)
          .meta({ description: 'This is an optional friendly name for the simulation.' })
          .exactOptional(),
        scenarioId: z
          .uuid()
          .meta({ description: 'This is the ID of the scenario to use for this simulation.' })
          .exactOptional(),
        personalityId: z
          .uuid()
          .meta({ description: 'This is the ID of the personality to use for this simulation.' })
          .exactOptional(),
        path: z
          .string()
          .regex(/\/^[a-zA-Z0-9][a-zA-Z0-9._-]*(?:\/[a-zA-Z0-9][a-zA-Z0-9._-]*){0,2}$\//)
          .max(255)
          .nullable()
          .meta({
            description:
              'Optional folder path for organizing simulations.\nSupports up to 3 levels (e.g., "dept/feature/variant").\nSet to null to remove from folder.',
          })
          .exactOptional(),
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
      z.object({
        id: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(1000),
          )
          .exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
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
      z.xor([
        z.intersection(
          CreateBarInsightFromCallTableDTOSchema,
          z.object({ type: z.literal('bar') }),
        ),
        z.intersection(
          CreatePieInsightFromCallTableDTOSchema,
          z.object({ type: z.literal('pie') }),
        ),
        z.intersection(
          CreateLineInsightFromCallTableDTOSchema,
          z.object({ type: z.literal('line') }),
        ),
        z.intersection(
          CreateTextInsightFromCallTableDTOSchema,
          z.object({ type: z.literal('text') }),
        ),
      ]),
    )
    .output(
      z.xor([
        z.intersection(BarInsightSchema, z.object({ type: z.literal('bar') })),
        z.intersection(PieInsightSchema, z.object({ type: z.literal('pie') })),
        z.intersection(LineInsightSchema, z.object({ type: z.literal('line') })),
        z.intersection(TextInsightSchema, z.object({ type: z.literal('text') })),
      ]),
    ),
  getReportingInsightId: oc
    .route({
      method: 'GET',
      path: '/reporting/insight/{id}',
      tags: ['Insight'],
      summary: 'Get Insight',
    })
    .input(z.object({ id: z.uuid() }))
    .output(
      z.xor([
        z.intersection(BarInsightSchema, z.object({ type: z.literal('bar') })),
        z.intersection(PieInsightSchema, z.object({ type: z.literal('pie') })),
        z.intersection(LineInsightSchema, z.object({ type: z.literal('line') })),
        z.intersection(TextInsightSchema, z.object({ type: z.literal('text') })),
      ]),
    ),
  deleteReportingInsightId: oc
    .route({
      method: 'DELETE',
      path: '/reporting/insight/{id}',
      tags: ['Insight'],
      summary: 'Delete Insight',
    })
    .input(z.object({ id: z.uuid() }))
    .output(
      z.xor([
        z.intersection(BarInsightSchema, z.object({ type: z.literal('bar') })),
        z.intersection(PieInsightSchema, z.object({ type: z.literal('pie') })),
        z.intersection(LineInsightSchema, z.object({ type: z.literal('line') })),
        z.intersection(TextInsightSchema, z.object({ type: z.literal('text') })),
      ]),
    ),
  patchReportingInsightId: oc
    .route({
      method: 'PATCH',
      path: '/reporting/insight/{id}',
      tags: ['Insight'],
      summary: 'Update Insight',
    })
    .input(z.object({ id: z.uuid() }))
    .output(
      z.xor([
        z.intersection(BarInsightSchema, z.object({ type: z.literal('bar') })),
        z.intersection(PieInsightSchema, z.object({ type: z.literal('pie') })),
        z.intersection(LineInsightSchema, z.object({ type: z.literal('line') })),
        z.intersection(TextInsightSchema, z.object({ type: z.literal('text') })),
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
      z.object({
        id: z.uuid(),
        formatPlan: InsightRunFormatPlanSchema.exactOptional(),
        timeRangeOverride: InsightTimeRangeWithStepSchema.meta({
          description:
            'This is the optional time range override for the insight.\nIf provided, overrides every field in the insight\'s timeRange.\nIf this is provided with missing fields, defaults will be used, not the insight\'s timeRange.\nstart default - "-7d"\nend default - "now"\nstep default - "day"\nFor Pie and Text Insights, step will be ignored even if provided.',
          examples: ['{ start: "2025-01-01", end: "2025-01-07", step: "day" }'],
        }).exactOptional(),
        assistantId: z
          .string()
          .meta({
            description:
              'Optional runtime assistant scope for dashboards.\nThis is applied to call-table queries without mutating the saved insight.',
          })
          .exactOptional(),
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
      z.xor([
        z.intersection(
          CreateBarInsightFromCallTableDTOSchema,
          z.object({ type: z.literal('bar') }),
        ),
        z.intersection(
          CreatePieInsightFromCallTableDTOSchema,
          z.object({ type: z.literal('pie') }),
        ),
        z.intersection(
          CreateLineInsightFromCallTableDTOSchema,
          z.object({ type: z.literal('line') }),
        ),
        z.intersection(
          CreateTextInsightFromCallTableDTOSchema,
          z.object({ type: z.literal('text') }),
        ),
      ]),
    )
    .output(InsightRunResponseSchema),
  getReportingBoard: oc
    .route({ method: 'GET', path: '/reporting/board', tags: ['Board'], summary: 'Get Boards' })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(1000),
          )
          .exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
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
    .input(z.object({ id: z.uuid() }))
    .output(BoardSchema),
  deleteReportingBoardId: oc
    .route({
      method: 'DELETE',
      path: '/reporting/board/{id}',
      tags: ['Board'],
      summary: 'Delete Board',
    })
    .input(z.object({ id: z.uuid() }))
    .output(BoardSchema),
  patchReportingBoardId: oc
    .route({
      method: 'PATCH',
      path: '/reporting/board/{id}',
      tags: ['Board'],
      summary: 'Update Board',
    })
    .input(
      z.object({
        id: z.uuid(),
        items: z
          .array(z.xor([BoardInsightItemSchema, BoardMetricWidgetItemSchema]))
          .meta({
            description:
              'This is the contents of the Board, which is an array of objects defining the type, contents, and position of the widgets on the Board.',
          })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .max(40)
          .meta({ description: 'This is the name of the Board.' })
          .exactOptional(),
        layout: BoardLayoutSchema.meta({
          description: 'This is the layout of the Board.',
        }).exactOptional(),
        timeRangeOverride: InsightTimeRangeWithStepSchema.meta({
          description:
            'This is the timerange override for the board.\nBy default, individual insights have their own timerange.\nThis is a global override for the board which will be passed to all insights on the board.',
        }).exactOptional(),
      }),
    )
    .output(BoardSchema),
  getEval: oc
    .route({ method: 'GET', path: '/eval', tags: ['Eval'], summary: 'List Evals' })
    .input(
      z.object({
        id: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(1000),
          )
          .exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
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
    .input(z.object({ id: z.uuid() }))
    .output(EvalSchema),
  deleteEvalId: oc
    .route({ method: 'DELETE', path: '/eval/{id}', tags: ['Eval'], summary: 'Delete Eval' })
    .input(z.object({ id: z.uuid() }))
    .output(EvalSchema),
  patchEvalId: oc
    .route({ method: 'PATCH', path: '/eval/{id}', tags: ['Eval'], summary: 'Update Eval' })
    .input(
      z.object({
        id: z.uuid(),
        messages: z
          .array(
            z.xor([
              ChatEvalAssistantMessageMockSchema,
              ChatEvalSystemMessageMockSchema,
              ChatEvalToolResponseMessageMockSchema,
              ChatEvalToolResponseMessageEvaluationSchema,
              ChatEvalUserMessageMockSchema,
              ChatEvalAssistantMessageEvaluationSchema,
            ]),
          )
          .meta({
            description:
              "This is the mock conversation that will be used to evaluate the flow of the conversation.\n\nMock Messages are used to simulate the flow of the conversation\n\nEvaluation Messages are used as checkpoints in the flow where the model's response to previous conversation needs to be evaluated to check the content and tool calls",
            examples: [
              '[{ role: "user", content: "Hello, how are you?" }, { role: "assistant", judgePlan: { type: "exact", content: "I am good, thank you!" } }]',
            ],
          })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .max(80)
          .meta({
            description:
              'This is the name of the eval.\nIt helps identify what the eval is checking for.',
            examples: ['Verified User Flow Eval'],
          })
          .exactOptional(),
        description: z
          .string()
          .max(500)
          .meta({
            description:
              'This is the description of the eval.\nThis helps describe the eval and its purpose in detail. It will not be used to evaluate the flow of the conversation.',
            examples: ['This eval checks if the user flow is verified.'],
          })
          .exactOptional(),
        type: z
          .literal('chat.mockConversation')
          .meta({
            description:
              'This is the type of the eval.\nCurrently it is fixed to `chat.mockConversation`.',
            examples: ['chat.mockConversation'],
          })
          .exactOptional(),
      }),
    )
    .output(EvalSchema),
  getEvalRunId: oc
    .route({ method: 'GET', path: '/eval/run/{id}', tags: ['Eval'], summary: 'Get Eval Run' })
    .input(z.object({ id: z.uuid() }))
    .output(EvalRunSchema),
  deleteEvalRunId: oc
    .route({ method: 'DELETE', path: '/eval/run/{id}', tags: ['Eval'], summary: 'Delete Eval Run' })
    .input(z.object({ id: z.uuid() }))
    .output(EvalRunSchema),
  getEvalRun: oc
    .route({ method: 'GET', path: '/eval/run', tags: ['Eval'], summary: 'List Eval Runs' })
    .input(
      z.object({
        sortBy: z.literal('createdAt').exactOptional(),
        search: z.string().max(256).exactOptional(),
        id: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(1000),
          )
          .exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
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
    .output(z.object({})),
  getObservabilityScorecardId: oc
    .route({
      method: 'GET',
      path: '/observability/scorecard/{id}',
      tags: ['Observability/Scorecard'],
      summary: 'Get Scorecard',
    })
    .input(z.object({ id: z.string() }))
    .output(ScorecardSchema),
  deleteObservabilityScorecardId: oc
    .route({
      method: 'DELETE',
      path: '/observability/scorecard/{id}',
      tags: ['Observability/Scorecard'],
      summary: 'Delete Scorecard',
    })
    .input(z.object({ id: z.string() }))
    .output(ScorecardSchema),
  patchObservabilityScorecardId: oc
    .route({
      method: 'PATCH',
      path: '/observability/scorecard/{id}',
      tags: ['Observability/Scorecard'],
      summary: 'Update Scorecard',
    })
    .input(
      z.object({
        id: z.string(),
        name: z
          .string()
          .max(80)
          .meta({
            description:
              'This is the name of the scorecard. It is only for user reference and will not be used for any evaluation.',
          })
          .exactOptional(),
        description: z
          .string()
          .max(500)
          .meta({
            description:
              'This is the description of the scorecard. It is only for user reference and will not be used for any evaluation.',
          })
          .exactOptional(),
        metrics: z
          .array(ScorecardMetricSchema)
          .meta({
            description:
              'These are the metrics that will be used to evaluate the scorecard.\nEach metric will have a set of conditions and points that will be used to generate the score.',
          })
          .exactOptional(),
        assistantIds: z
          .array(z.string())
          .meta({
            description:
              "These are the assistant IDs that this scorecard is linked to.\nWhen linked to assistants, this scorecard will be available for evaluation during those assistants' calls.",
          })
          .exactOptional(),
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
      z.object({
        id: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(1000),
          )
          .exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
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
      z.object({
        provider: z.enum(['cartesia', '11labs']),
        resourceName: z.literal('pronunciation-dictionary'),
        id: z.string().exactOptional(),
        resourceId: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(1000),
          )
          .exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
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
      z.object({
        provider: z.enum(['cartesia', '11labs']),
        resourceName: z.literal('pronunciation-dictionary'),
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
      z.object({
        provider: z.enum(['cartesia', '11labs']),
        resourceName: z.literal('pronunciation-dictionary'),
        id: z.uuid(),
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
      z.object({
        provider: z.enum(['cartesia', '11labs']),
        resourceName: z.literal('pronunciation-dictionary'),
        id: z.uuid(),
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
      z.object({
        provider: z.enum(['cartesia', '11labs']),
        resourceName: z.literal('pronunciation-dictionary'),
        id: z.uuid(),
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
    .output(z.array(AnalyticsQueryResultSchema)),
}
