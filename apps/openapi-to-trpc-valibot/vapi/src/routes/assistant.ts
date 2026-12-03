import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AnalysisPlanSchema,
  AnthropicBedrockModelSchema,
  AnthropicModelSchema,
  AnyscaleModelSchema,
  ArtifactPlanSchema,
  AssemblyAITranscriberSchema,
  AssistantSaveResponseSchema,
  AssistantSchema,
  AzureSpeechTranscriberSchema,
  AzureVoiceSchema,
  BackgroundSpeechDenoisingPlanSchema,
  CallHookAssistantSpeechInterruptedSchema,
  CallHookCallEndingSchema,
  CallHookCustomerSpeechInterruptedSchema,
  CallHookCustomerSpeechTimeoutSchema,
  CartesiaTranscriberSchema,
  CartesiaVoiceSchema,
  CerebrasModelSchema,
  CompliancePlanSchema,
  CreateAnthropicBedrockCredentialDTOSchema,
  CreateAnthropicCredentialDTOSchema,
  CreateAnyscaleCredentialDTOSchema,
  CreateAssemblyAICredentialDTOSchema,
  CreateAssistantDTOSchema,
  CreateAzureCredentialDTOSchema,
  CreateAzureOpenAICredentialDTOSchema,
  CreateByoSipTrunkCredentialDTOSchema,
  CreateCartesiaCredentialDTOSchema,
  CreateCerebrasCredentialDTOSchema,
  CreateCloudflareCredentialDTOSchema,
  CreateCustomCredentialDTOSchema,
  CreateCustomLLMCredentialDTOSchema,
  CreateDeepInfraCredentialDTOSchema,
  CreateDeepSeekCredentialDTOSchema,
  CreateDeepgramCredentialDTOSchema,
  CreateElevenLabsCredentialDTOSchema,
  CreateEmailCredentialDTOSchema,
  CreateGcpCredentialDTOSchema,
  CreateGladiaCredentialDTOSchema,
  CreateGoHighLevelCredentialDTOSchema,
  CreateGoHighLevelMCPCredentialDTOSchema,
  CreateGoogleCalendarOAuth2AuthorizationCredentialDTOSchema,
  CreateGoogleCalendarOAuth2ClientCredentialDTOSchema,
  CreateGoogleCredentialDTOSchema,
  CreateGoogleSheetsOAuth2AuthorizationCredentialDTOSchema,
  CreateGroqCredentialDTOSchema,
  CreateHumeCredentialDTOSchema,
  CreateInflectionAICredentialDTOSchema,
  CreateInworldCredentialDTOSchema,
  CreateLangfuseCredentialDTOSchema,
  CreateLmntCredentialDTOSchema,
  CreateMakeCredentialDTOSchema,
  CreateMicrosoftCredentialDTOSchema,
  CreateMinimaxCredentialDTOSchema,
  CreateMistralCredentialDTOSchema,
  CreateNeuphonicCredentialDTOSchema,
  CreateOpenAICredentialDTOSchema,
  CreateOpenRouterCredentialDTOSchema,
  CreatePerplexityAICredentialDTOSchema,
  CreatePlayHTCredentialDTOSchema,
  CreateReson8CredentialDTOSchema,
  CreateRimeAICredentialDTOSchema,
  CreateRunpodCredentialDTOSchema,
  CreateS3CompatibleCredentialDTOSchema,
  CreateS3CredentialDTOSchema,
  CreateSlackOAuth2AuthorizationCredentialDTOSchema,
  CreateSlackWebhookCredentialDTOSchema,
  CreateSmallestAICredentialDTOSchema,
  CreateSonioxCredentialDTOSchema,
  CreateSpeechmaticsCredentialDTOSchema,
  CreateSupabaseCredentialDTOSchema,
  CreateTavusCredentialDTOSchema,
  CreateTogetherAICredentialDTOSchema,
  CreateTwilioCredentialDTOSchema,
  CreateVonageCredentialDTOSchema,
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
  ElevenLabsTranscriberSchema,
  ElevenLabsVoiceSchema,
  GladiaTranscriberSchema,
  GoogleModelSchema,
  GoogleTranscriberSchema,
  GoogleVoicemailDetectionPlanSchema,
  GroqModelSchema,
  HumeVoiceSchema,
  InflectionAIModelSchema,
  InworldVoiceSchema,
  KeypadInputPlanSchema,
  LMNTVoiceSchema,
  LangfuseObservabilityPlanSchema,
  MicrosoftVoiceSchema,
  MinimaxLLMModelSchema,
  MinimaxVoiceSchema,
  MonitorPlanSchema,
  NeuphonicVoiceSchema,
  OpenAIModelSchema,
  OpenAITranscriberSchema,
  OpenAIVoiceSchema,
  OpenAIVoicemailDetectionPlanSchema,
  OpenRouterModelSchema,
  PerplexityAIModelSchema,
  PlayHTVoiceSchema,
  Reson8TranscriberSchema,
  RimeAIVoiceSchema,
  ServerSchema,
  SesameVoiceSchema,
  SessionCreatedHookSchema,
  SmallestAIVoiceSchema,
  SonioxTranscriberSchema,
  SpeechmaticsTranscriberSchema,
  StartSpeakingPlanSchema,
  StopSpeakingPlanSchema,
  TalkscriberTranscriberSchema,
  TogetherAIModelSchema,
  TransportConfigurationTwilioSchema,
  TwilioVoicemailDetectionPlanSchema,
  VapiModelSchema,
  VapiTranscriberSchema,
  VapiVoiceSchema,
  VapiVoicemailDetectionPlanSchema,
  WellSaidVoiceSchema,
  XaiModelSchema,
  XaiTranscriberSchema,
  XaiVoiceSchema,
} from '../components'

const t = initTRPC.create()

export const assistantRouter = t.router({
  getAssistant: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.minValue(0), v.maxValue(1000)),
          createdAtGt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          createdAtLt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          createdAtGe: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          createdAtLe: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAtGt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAtLt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAtGe: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAtLe: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    )
    .output(v.array(AssistantSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssistant: t.procedure
    .input(CreateAssistantDTOSchema)
    .output(AssistantSaveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssistantId: t.procedure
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
    .output(AssistantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAssistantId: t.procedure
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
    .output(AssistantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAssistantId: t.procedure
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
        firstMessageInterruptionsEnabled: v.optional(v.boolean(), false),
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
    .output(AssistantSaveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
