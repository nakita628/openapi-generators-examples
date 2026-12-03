import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        limit: z.number().min(0).max(1000).exactOptional(),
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
    .output(z.array(AssistantSchema))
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
    .input(z.object({ id: z.uuid() }))
    .output(AssistantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAssistantId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(AssistantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAssistantId: t.procedure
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
    .output(AssistantSaveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
