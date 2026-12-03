import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AgentConfigurationV1Schema,
  AgentThinkModelsV1ResponseSchema,
  AgentVariableV1Schema,
  BillingBreakdownV1ResponseSchema,
  CreateAgentConfigurationV1ResponseSchema,
  CreateKeyV1ResponseSchema,
  CreateProjectDistributionCredentialsV1ResponseSchema,
  CreateProjectInviteV1ResponseSchema,
  DeleteAgentConfigurationV1ResponseSchema,
  DeleteAgentVariableV1ResponseSchema,
  DeleteProjectInviteV1ResponseSchema,
  DeleteProjectKeyV1ResponseSchema,
  DeleteProjectMemberV1ResponseSchema,
  DeleteProjectV1ResponseSchema,
  GetModelV1ResponseSchema,
  GetProjectBalanceV1ResponseSchema,
  GetProjectDistributionCredentialsV1ResponseSchema,
  GetProjectKeyV1ResponseSchema,
  GetProjectRequestV1ResponseSchema,
  GetProjectV1ResponseSchema,
  GrantV1RequestSchema,
  GrantV1ResponseSchema,
  LeaveProjectV1ResponseSchema,
  ListAgentConfigurationsV1ResponseSchema,
  ListAgentVariablesV1ResponseSchema,
  ListBillingFieldsV1ResponseSchema,
  ListModelsV1ResponseSchema,
  ListProjectBalancesV1ResponseSchema,
  ListProjectDistributionCredentialsV1ResponseSchema,
  ListProjectInvitesV1ResponseSchema,
  ListProjectKeysV1ResponseSchema,
  ListProjectMemberScopesV1ResponseSchema,
  ListProjectMembersV1ResponseSchema,
  ListProjectPurchasesV1ResponseSchema,
  ListProjectRequestsV1ResponseSchema,
  ListProjectsV1ResponseSchema,
  ListenV1MediaTranscribeResponse200Schema,
  ReadV1ResponseSchema,
  SpeakV1AudioGenerateResponse200Schema,
  SpeakV2AcceptedResponseSchema,
  UpdateProjectMemberScopesV1ResponseSchema,
  UpdateProjectV1ResponseSchema,
  UsageBreakdownV1ResponseSchema,
  UsageFieldsV1ResponseSchema,
  UsageV1ResponseSchema,
  V1ListenPostParametersCallbackMethodSchema,
  V1ListenPostParametersCustomIntentModeSchema,
  V1ListenPostParametersCustomIntentSchema,
  V1ListenPostParametersCustomTopicModeSchema,
  V1ListenPostParametersCustomTopicSchema,
  V1ListenPostParametersDetectLanguageSchema,
  V1ListenPostParametersDiarizeModelSchema,
  V1ListenPostParametersEncodingSchema,
  V1ListenPostParametersExtraSchema,
  V1ListenPostParametersKeywordsSchema,
  V1ListenPostParametersLanguageHintSchema,
  V1ListenPostParametersModelSchema,
  V1ListenPostParametersRedactSchema,
  V1ListenPostParametersReplaceSchema,
  V1ListenPostParametersSearchSchema,
  V1ListenPostParametersSummarizeSchema,
  V1ListenPostParametersTagSchema,
  V1ListenPostParametersVersionSchema,
  V1ProjectsProjectIdBillingBreakdownGetParametersDeploymentSchema,
  V1ProjectsProjectIdBillingBreakdownGetParametersGroupingSchemaItemsSchema,
  V1ProjectsProjectIdKeysGetParametersStatusSchema,
  V1ProjectsProjectIdRequestsGetParametersDeploymentSchema,
  V1ProjectsProjectIdRequestsGetParametersEndpointSchema,
  V1ProjectsProjectIdRequestsGetParametersMethodSchema,
  V1ProjectsProjectIdRequestsGetParametersStatusSchema,
  V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersProviderSchema,
  V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersScopesSchemaItemsSchema,
  V1ProjectsProjectIdUsageBreakdownGetParametersDeploymentSchema,
  V1ProjectsProjectIdUsageBreakdownGetParametersEndpointSchema,
  V1ProjectsProjectIdUsageBreakdownGetParametersGroupingSchema,
  V1ProjectsProjectIdUsageBreakdownGetParametersMethodSchema,
  V1ProjectsProjectIdUsageGetParametersDeploymentSchema,
  V1ProjectsProjectIdUsageGetParametersEndpointSchema,
  V1ProjectsProjectIdUsageGetParametersMethodSchema,
  V1ReadPostParametersCallbackMethodSchema,
  V1ReadPostParametersCustomIntentModeSchema,
  V1ReadPostParametersCustomIntentSchema,
  V1ReadPostParametersCustomTopicModeSchema,
  V1ReadPostParametersCustomTopicSchema,
  V1ReadPostParametersSummarizeSchema,
  V1ReadPostParametersTagSchema,
  V1SpeakPostParametersBitRateSchema,
  V1SpeakPostParametersCallbackMethodSchema,
  V1SpeakPostParametersContainerSchema,
  V1SpeakPostParametersEncodingSchema,
  V1SpeakPostParametersModelSchema,
  V1SpeakPostParametersSampleRateSchema,
  V1SpeakPostParametersTagSchema,
  V2SpeakPostParametersBitRateSchema,
  V2SpeakPostParametersCallbackMethodSchema,
  V2SpeakPostParametersContainerSchema,
  V2SpeakPostParametersEncodingSchema,
  V2SpeakPostParametersExpressivitySchema,
  V2SpeakPostParametersPrioritySchema,
  V2SpeakPostParametersSampleRateSchema,
  V2SpeakPostParametersTagSchema,
} from './components'

export const contract = {
  getV1AgentSettingsThinkModels: oc
    .route({
      method: 'GET',
      path: '/v1/agent/settings/think/models',
      tags: ['models'],
      summary: 'List Agent Think Models',
      description: 'Retrieves the available think models that can be used for AI agent processing',
      successDescription: 'List of available think models',
    })
    .output(AgentThinkModelsV1ResponseSchema),
  getV1ProjectsProjectIdAgents: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/agents',
      tags: ['configurations'],
      summary: 'List Agent Configurations',
      description:
        'Returns all agent configurations for the specified project. Configurations are returned in their uninterpolated form—template variable placeholders appear as-is rather than with their substituted values.',
      successDescription: 'A list of agent configurations',
    })
    .input(v.object({ project_id: v.string() }))
    .output(ListAgentConfigurationsV1ResponseSchema),
  postV1ProjectsProjectIdAgents: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project_id}/agents',
      tags: ['configurations'],
      summary: 'Create an Agent Configuration',
      description:
        'Creates a new reusable agent configuration. The `config` field must be a valid JSON string representing the `agent` block of a Settings message. The returned `agent_id` can be passed in place of the full `agent` object in future Settings messages.',
      successDescription: 'Agent configuration created successfully',
    })
    .input(
      v.object({
        project_id: v.string(),
        config: v.pipe(
          v.string(),
          v.description('A valid JSON string representing the agent block of a Settings message'),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'A map of arbitrary key-value pairs for labeling or organizing the agent configuration',
            ),
          ),
        ),
        api_version: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.integer()), 1),
            v.description('API version. Defaults to 1'),
          ),
        ),
      }),
    )
    .output(CreateAgentConfigurationV1ResponseSchema),
  getV1ProjectsProjectIdAgentsAgentId: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/agents/{agent_id}',
      tags: ['configurations'],
      summary: 'Get an Agent Configuration',
      description: 'Returns the specified agent configuration in its uninterpolated form',
      successDescription: 'An agent configuration',
    })
    .input(v.object({ project_id: v.string(), agent_id: v.string() }))
    .output(AgentConfigurationV1Schema),
  putV1ProjectsProjectIdAgentsAgentId: oc
    .route({
      method: 'PUT',
      path: '/v1/projects/{project_id}/agents/{agent_id}',
      tags: ['configurations'],
      summary: 'Update Agent Metadata',
      description:
        'Updates the metadata associated with an agent configuration. The config itself is immutable—to change the configuration, delete the existing agent and create a new one.',
      successDescription: 'Agent configuration updated',
    })
    .input(
      v.object({
        project_id: v.string(),
        agent_id: v.string(),
        metadata: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'A map of string key-value pairs to associate with this agent configuration',
          ),
        ),
      }),
    )
    .output(AgentConfigurationV1Schema),
  deleteV1ProjectsProjectIdAgentsAgentId: oc
    .route({
      method: 'DELETE',
      path: '/v1/projects/{project_id}/agents/{agent_id}',
      tags: ['configurations'],
      summary: 'Delete an Agent Configuration',
      description:
        'Deletes the specified agent configuration. Deleting an agent configuration can cause a production outage if your service references this agent UUID. Migrate all active sessions to a new configuration before deleting.',
      successDescription: 'Agent configuration deleted',
    })
    .input(v.object({ project_id: v.string(), agent_id: v.string() }))
    .output(DeleteAgentConfigurationV1ResponseSchema),
  getV1ProjectsProjectIdAgentVariables: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/agent-variables',
      tags: ['variables'],
      summary: 'List Agent Variables',
      description: 'Returns all template variables for the specified project',
      successDescription: 'A list of agent variables',
    })
    .input(v.object({ project_id: v.string() }))
    .output(ListAgentVariablesV1ResponseSchema),
  postV1ProjectsProjectIdAgentVariables: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project_id}/agent-variables',
      tags: ['variables'],
      summary: 'Create an Agent Variable',
      description:
        'Creates a new template variable. Variables follow the `DG_<VARIABLE_NAME>` naming format and can substitute any JSON value in an agent configuration.',
      successDescription: 'Agent variable created successfully',
    })
    .input(
      v.object({
        project_id: v.string(),
        key: v.pipe(
          v.string(),
          v.description('The variable name, following the DG_<VARIABLE_NAME> format'),
        ),
        value: v.pipe(
          v.any(),
          v.description(
            'The value to substitute. Can be any valid JSON type (string, number, boolean, object, or array)',
          ),
        ),
        api_version: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.integer()), 1),
            v.description('API version. Defaults to 1'),
          ),
        ),
      }),
    )
    .output(AgentVariableV1Schema),
  getV1ProjectsProjectIdAgentVariablesVariableId: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/agent-variables/{variable_id}',
      tags: ['variables'],
      summary: 'Get an Agent Variable',
      description: 'Returns the specified template variable',
      successDescription: 'An agent variable',
    })
    .input(v.object({ project_id: v.string(), variable_id: v.string() }))
    .output(AgentVariableV1Schema),
  deleteV1ProjectsProjectIdAgentVariablesVariableId: oc
    .route({
      method: 'DELETE',
      path: '/v1/projects/{project_id}/agent-variables/{variable_id}',
      tags: ['variables'],
      summary: 'Delete an Agent Variable',
      description: 'Deletes the specified template variable',
      successDescription: 'Agent variable deleted',
    })
    .input(v.object({ project_id: v.string(), variable_id: v.string() }))
    .output(DeleteAgentVariableV1ResponseSchema),
  patchV1ProjectsProjectIdAgentVariablesVariableId: oc
    .route({
      method: 'PATCH',
      path: '/v1/projects/{project_id}/agent-variables/{variable_id}',
      tags: ['variables'],
      summary: 'Update an Agent Variable',
      description: 'Updates the value of an existing template variable',
      successDescription: 'Agent variable updated',
    })
    .input(
      v.object({
        project_id: v.string(),
        variable_id: v.string(),
        value: v.pipe(v.any(), v.description('The new value to substitute')),
      }),
    )
    .output(AgentVariableV1Schema),
  postV1Listen: oc
    .route({
      method: 'POST',
      path: '/v1/listen',
      tags: ['media'],
      summary: 'Transcribe and analyze pre-recorded audio and video',
      description: "Transcribe audio and video using Deepgram's speech-to-text REST API",
      successDescription:
        'Returns either transcription results, or a request_id when using a callback.',
    })
    .input(
      v.object({
        callback: v.optional(v.string()),
        callback_method: v.optional(v.optional(V1ListenPostParametersCallbackMethodSchema, 'POST')),
        extra: v.optional(V1ListenPostParametersExtraSchema),
        sentiment: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        summarize: v.optional(V1ListenPostParametersSummarizeSchema),
        tag: v.optional(V1ListenPostParametersTagSchema),
        topics: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        custom_topic: v.optional(V1ListenPostParametersCustomTopicSchema),
        custom_topic_mode: v.optional(
          v.optional(V1ListenPostParametersCustomTopicModeSchema, 'extended'),
        ),
        intents: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        custom_intent: v.optional(V1ListenPostParametersCustomIntentSchema),
        custom_intent_mode: v.optional(
          v.optional(V1ListenPostParametersCustomIntentModeSchema, 'extended'),
        ),
        detect_entities: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        detect_language: v.optional(V1ListenPostParametersDetectLanguageSchema),
        diarize: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        diarize_model: v.optional(V1ListenPostParametersDiarizeModelSchema),
        dictation: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        encoding: v.optional(V1ListenPostParametersEncodingSchema),
        filler_words: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        keyterm: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        keywords: v.optional(V1ListenPostParametersKeywordsSchema),
        language: v.optional(v.optional(v.string(), 'en')),
        language_hint: v.optional(V1ListenPostParametersLanguageHintSchema),
        measurements: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        model: v.optional(v.optional(V1ListenPostParametersModelSchema, 'base-general')),
        multichannel: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        numerals: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        paragraphs: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        profanity_filter: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        punctuate: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        redact: v.optional(v.optional(V1ListenPostParametersRedactSchema, 'false')),
        redact_usage: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        replace: v.optional(V1ListenPostParametersReplaceSchema),
        search: v.optional(V1ListenPostParametersSearchSchema),
        smart_format: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        utterances: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        utt_split: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '0.8',
            ),
            v.metadata({ default: 0.8 }),
          ),
        ),
        version: v.optional(v.optional(V1ListenPostParametersVersionSchema, 'latest')),
        mip_opt_out: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        url: v.pipe(v.string(), v.url()),
      }),
    )
    .output(ListenV1MediaTranscribeResponse200Schema),
  postV1Speak: oc
    .route({
      method: 'POST',
      path: '/v1/speak',
      tags: ['audio'],
      summary: 'Text to Speech transformation',
      description: "Convert text into natural-sounding speech using Deepgram's TTS REST API",
      successDescription: 'Successful text-to-speech transformation',
    })
    .input(
      v.object({
        callback: v.optional(v.string()),
        callback_method: v.optional(v.optional(V1SpeakPostParametersCallbackMethodSchema, 'POST')),
        mip_opt_out: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        tag: v.optional(V1SpeakPostParametersTagSchema),
        bit_rate: v.optional(
          v.pipe(
            v.optional(V1SpeakPostParametersBitRateSchema, '48000'),
            v.metadata({ default: 48000 }),
          ),
        ),
        container: v.optional(v.optional(V1SpeakPostParametersContainerSchema, 'wav')),
        encoding: v.optional(v.optional(V1SpeakPostParametersEncodingSchema, 'mp3')),
        model: v.optional(v.optional(V1SpeakPostParametersModelSchema, 'aura-asteria-en')),
        sample_rate: v.optional(
          v.pipe(
            v.optional(V1SpeakPostParametersSampleRateSchema, '24000'),
            v.metadata({ default: 24000 }),
          ),
        ),
        speed: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 0.7, maximum: 1.5 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(0.7),
                v.maxValue(1.5),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        text: v.pipe(v.string(), v.description('The text content to be converted to speech')),
      }),
    )
    .output(SpeakV1AudioGenerateResponse200Schema),
  postV1Read: oc
    .route({
      method: 'POST',
      path: '/v1/read',
      tags: ['text'],
      summary: 'Analyze text content',
      description: 'Analyze text content using Deepgrams text analysis API',
      successDescription: 'Successful text analysis',
    })
    .input(
      v.object({
        callback: v.optional(v.string()),
        callback_method: v.optional(v.optional(V1ReadPostParametersCallbackMethodSchema, 'POST')),
        sentiment: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        summarize: v.optional(V1ReadPostParametersSummarizeSchema),
        tag: v.optional(V1ReadPostParametersTagSchema),
        topics: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        custom_topic: v.optional(V1ReadPostParametersCustomTopicSchema),
        custom_topic_mode: v.optional(
          v.optional(V1ReadPostParametersCustomTopicModeSchema, 'extended'),
        ),
        intents: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        custom_intent: v.optional(V1ReadPostParametersCustomIntentSchema),
        custom_intent_mode: v.optional(
          v.optional(V1ReadPostParametersCustomIntentModeSchema, 'extended'),
        ),
        language: v.optional(v.optional(v.string(), 'en')),
      }),
    )
    .output(ReadV1ResponseSchema),
  getV1Projects: oc
    .route({
      method: 'GET',
      path: '/v1/projects',
      tags: ['projects'],
      summary: 'List Projects',
      description: 'Retrieves basic information about the projects associated with the API key',
      successDescription: 'A list of projects',
    })
    .output(ListProjectsV1ResponseSchema),
  getV1ProjectsProjectId: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}',
      tags: ['projects'],
      summary: 'Get a Project',
      description: 'Retrieves information about the specified project',
      successDescription: 'A project',
    })
    .input(
      v.object({
        project_id: v.string(),
        limit: v.optional(
          v.pipe(
            v.optional(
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
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    )
    .output(GetProjectV1ResponseSchema),
  deleteV1ProjectsProjectId: oc
    .route({
      method: 'DELETE',
      path: '/v1/projects/{project_id}',
      tags: ['projects'],
      summary: 'Delete a Project',
      description: 'Deletes the specified project',
      successDescription: 'A project',
    })
    .input(v.object({ project_id: v.string() }))
    .output(DeleteProjectV1ResponseSchema),
  patchV1ProjectsProjectId: oc
    .route({
      method: 'PATCH',
      path: '/v1/projects/{project_id}',
      tags: ['projects'],
      summary: 'Update a Project',
      description: 'Updates the name or other properties of an existing project',
      successDescription: 'A project',
    })
    .input(
      v.object({
        project_id: v.string(),
        name: v.optional(v.pipe(v.string(), v.description('The name of the project'))),
      }),
    )
    .output(UpdateProjectV1ResponseSchema),
  deleteV1ProjectsProjectIdLeave: oc
    .route({
      method: 'DELETE',
      path: '/v1/projects/{project_id}/leave',
      tags: ['projects'],
      summary: 'Leave a Project',
      description: 'Removes the authenticated account from the specific project',
      successDescription: 'Successfully removed account from project',
    })
    .input(v.object({ project_id: v.string() }))
    .output(LeaveProjectV1ResponseSchema),
  getV1ProjectsProjectIdModels: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/models',
      tags: ['models'],
      summary: 'List Project Models',
      description:
        'Returns metadata on all the latest models that a specific project has access to, including non-public models',
      successDescription: 'A list of models',
    })
    .input(
      v.object({
        project_id: v.string(),
        include_outdated: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ListModelsV1ResponseSchema),
  getV1ProjectsProjectIdModelsModelId: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/models/{model_id}',
      tags: ['models'],
      summary: 'Get a Project Model',
      description: 'Returns metadata for a specific model',
      successDescription: 'A model object that can be either STT or TTS',
    })
    .input(v.object({ project_id: v.string(), model_id: v.string() }))
    .output(GetModelV1ResponseSchema),
  getV1Models: oc
    .route({
      method: 'GET',
      path: '/v1/models',
      tags: ['models'],
      summary: 'List Models',
      description:
        'Returns metadata on all the latest public models. To retrieve custom models, use Get Project Models.',
      successDescription: 'A list of models',
    })
    .input(
      v.object({
        include_outdated: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ListModelsV1ResponseSchema),
  getV1ModelsModelId: oc
    .route({
      method: 'GET',
      path: '/v1/models/{model_id}',
      tags: ['models'],
      summary: 'Get a specific Model',
      description: 'Returns metadata for a specific public model',
      successDescription: 'A model object that can be either STT or TTS',
    })
    .input(v.object({ model_id: v.string() }))
    .output(GetModelV1ResponseSchema),
  getV1ProjectsProjectIdKeys: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/keys',
      tags: ['keys'],
      summary: 'List Project Keys',
      description: 'Retrieves all API keys associated with the specified project',
      successDescription: 'A list of API keys',
    })
    .input(
      v.object({
        project_id: v.string(),
        status: v.optional(V1ProjectsProjectIdKeysGetParametersStatusSchema),
      }),
    )
    .output(ListProjectKeysV1ResponseSchema),
  postV1ProjectsProjectIdKeys: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project_id}/keys',
      tags: ['keys'],
      summary: 'Create a Project Key',
      description: 'Creates a new API key with specified settings for the project',
      successDescription: 'API key created successfully',
    })
    .input(
      v.object({
        project_id: v.string(),
        comment: v.string(),
        scopes: v.array(v.string()),
        tags: v.optional(v.array(v.string())),
        expiration_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        time_to_live_in_seconds: v.optional(v.number()),
      }),
    )
    .output(CreateKeyV1ResponseSchema),
  getV1ProjectsProjectIdKeysKeyId: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/keys/{key_id}',
      tags: ['keys'],
      summary: 'Get a Project Key',
      description: 'Retrieves information about a specified API key',
      successDescription: 'A specific API key',
    })
    .input(v.object({ project_id: v.string(), key_id: v.string() }))
    .output(GetProjectKeyV1ResponseSchema),
  deleteV1ProjectsProjectIdKeysKeyId: oc
    .route({
      method: 'DELETE',
      path: '/v1/projects/{project_id}/keys/{key_id}',
      tags: ['keys'],
      summary: 'Delete a Project Key',
      description: 'Deletes an API key for a specific project',
      successDescription: 'API key deleted',
    })
    .input(v.object({ project_id: v.string(), key_id: v.string() }))
    .output(DeleteProjectKeyV1ResponseSchema),
  getV1ProjectsProjectIdMembers: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/members',
      tags: ['members'],
      summary: 'List Project Members',
      description: 'Retrieves a list of members for a given project',
      successDescription: 'A list of members for a given project',
    })
    .input(v.object({ project_id: v.string() }))
    .output(ListProjectMembersV1ResponseSchema),
  deleteV1ProjectsProjectIdMembersMemberId: oc
    .route({
      method: 'DELETE',
      path: '/v1/projects/{project_id}/members/{member_id}',
      tags: ['members'],
      summary: 'Delete a Project Member',
      description: 'Removes a member from the project using their unique member ID',
      successDescription: 'Delete the specific member from the project',
    })
    .input(v.object({ project_id: v.string(), member_id: v.string() }))
    .output(DeleteProjectMemberV1ResponseSchema),
  getV1ProjectsProjectIdMembersMemberIdScopes: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/members/{member_id}/scopes',
      tags: ['scopes'],
      summary: 'List Project Member Scopes',
      description: 'Retrieves a list of scopes for a specific member',
      successDescription: 'A list of scopes for a specific member',
    })
    .input(v.object({ project_id: v.string(), member_id: v.string() }))
    .output(ListProjectMemberScopesV1ResponseSchema),
  putV1ProjectsProjectIdMembersMemberIdScopes: oc
    .route({
      method: 'PUT',
      path: '/v1/projects/{project_id}/members/{member_id}/scopes',
      tags: ['scopes'],
      summary: 'Update Project Member Scopes',
      description: 'Updates the scopes for a specific member',
      successDescription: 'Updated the scopes for a specific member',
    })
    .input(
      v.object({
        project_id: v.string(),
        member_id: v.string(),
        scope: v.pipe(v.string(), v.description('A scope to update')),
      }),
    )
    .output(UpdateProjectMemberScopesV1ResponseSchema),
  getV1ProjectsProjectIdInvites: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/invites',
      tags: ['invites'],
      summary: 'List Project Invites',
      description: 'Generates a list of invites for a specific project',
      successDescription: 'A list of invites for a specific project',
    })
    .input(v.object({ project_id: v.string() }))
    .output(ListProjectInvitesV1ResponseSchema),
  postV1ProjectsProjectIdInvites: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project_id}/invites',
      tags: ['invites'],
      summary: 'Create a Project Invite',
      description: 'Generates an invite for a specific project',
      successDescription: 'The invite was successfully generated',
    })
    .input(
      v.object({
        project_id: v.string(),
        email: v.pipe(v.string(), v.description('The email address of the invitee')),
        scope: v.pipe(v.string(), v.description('The scope of the invitee')),
      }),
    )
    .output(CreateProjectInviteV1ResponseSchema),
  deleteV1ProjectsProjectIdInvitesEmail: oc
    .route({
      method: 'DELETE',
      path: '/v1/projects/{project_id}/invites/{email}',
      tags: ['invites'],
      summary: 'Delete a Project Invite',
      description: 'Deletes an invite for a specific project',
      successDescription: 'The invite was successfully deleted',
    })
    .input(v.object({ project_id: v.string(), email: v.string() }))
    .output(DeleteProjectInviteV1ResponseSchema),
  getV1ProjectsProjectIdRequests: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/requests',
      tags: ['requests'],
      summary: 'List Project Requests',
      description: 'Generates a list of requests for a specific project',
      successDescription: 'A list of requests for a specific project',
    })
    .input(
      v.object({
        project_id: v.string(),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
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
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        accessor: v.optional(v.string()),
        request_id: v.optional(v.string()),
        deployment: v.optional(V1ProjectsProjectIdRequestsGetParametersDeploymentSchema),
        endpoint: v.optional(V1ProjectsProjectIdRequestsGetParametersEndpointSchema),
        method: v.optional(V1ProjectsProjectIdRequestsGetParametersMethodSchema),
        status: v.optional(V1ProjectsProjectIdRequestsGetParametersStatusSchema),
      }),
    )
    .output(ListProjectRequestsV1ResponseSchema),
  getV1ProjectsProjectIdRequestsRequestId: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/requests/{request_id}',
      tags: ['requests'],
      summary: 'Get a Project Request',
      description: 'Retrieves a specific request for a specific project',
      successDescription: 'A specific request for a specific project',
    })
    .input(v.object({ project_id: v.string(), request_id: v.string() }))
    .output(GetProjectRequestV1ResponseSchema),
  getV1ProjectsProjectIdUsage: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/usage',
      tags: ['usage'],
      summary: 'Get Project Usage',
      description:
        'Retrieves the usage for a specific project. Use Get Project Usage Breakdown for a more comprehensive usage summary.',
      deprecated: true,
      successDescription: 'A specific request for a specific project',
    })
    .input(
      v.object({
        project_id: v.string(),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        accessor: v.optional(v.string()),
        alternatives: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        callback_method: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        callback: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        channels: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        custom_intent_mode: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        custom_intent: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        custom_topic_mode: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        custom_topic: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        deployment: v.optional(V1ProjectsProjectIdUsageGetParametersDeploymentSchema),
        detect_entities: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        detect_language: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        diarize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        dictation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        encoding: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        endpoint: v.optional(V1ProjectsProjectIdUsageGetParametersEndpointSchema),
        extra: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        filler_words: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        intents: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        keyterm: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        keywords: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        language: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        measurements: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        method: v.optional(V1ProjectsProjectIdUsageGetParametersMethodSchema),
        model: v.optional(v.string()),
        multichannel: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        numerals: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        paragraphs: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        profanity_filter: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        punctuate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        redact: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        replace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        sample_rate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        search: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        sentiment: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        smart_format: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        summarize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        tag: v.optional(v.string()),
        topics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        utt_split: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        utterances: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(UsageV1ResponseSchema),
  getV1ProjectsProjectIdUsageFields: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/usage/fields',
      tags: ['fields'],
      summary: 'List Project Usage Fields',
      description:
        'Lists the features, models, tags, languages, and processing method used for requests in the specified project',
      successDescription: 'A list of fields for a specific project',
    })
    .input(
      v.object({
        project_id: v.string(),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    )
    .output(UsageFieldsV1ResponseSchema),
  getV1ProjectsProjectIdUsageBreakdown: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/usage/breakdown',
      tags: ['breakdown'],
      summary: 'Get Project Usage Breakdown',
      description:
        'Retrieves the usage breakdown for a specific project, with various filter options by API feature or by groupings. Setting a feature (e.g. diarize) to true includes requests that used that feature, while false excludes requests that used it. Multiple true filters are combined with OR logic, while false filters use AND logic.',
      successDescription: 'Usage breakdown response',
    })
    .input(
      v.object({
        project_id: v.string(),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        grouping: v.optional(V1ProjectsProjectIdUsageBreakdownGetParametersGroupingSchema),
        accessor: v.optional(v.string()),
        alternatives: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        callback_method: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        callback: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        channels: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        custom_intent_mode: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        custom_intent: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        custom_topic_mode: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        custom_topic: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        deployment: v.optional(V1ProjectsProjectIdUsageBreakdownGetParametersDeploymentSchema),
        detect_entities: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        detect_language: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        diarize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        dictation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        encoding: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        endpoint: v.optional(V1ProjectsProjectIdUsageBreakdownGetParametersEndpointSchema),
        extra: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        filler_words: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        intents: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        keyterm: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        keywords: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        language: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        measurements: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        method: v.optional(V1ProjectsProjectIdUsageBreakdownGetParametersMethodSchema),
        model: v.optional(v.string()),
        multichannel: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        numerals: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        paragraphs: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        profanity_filter: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        punctuate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        redact: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        replace: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        sample_rate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        search: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        sentiment: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        smart_format: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        summarize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        tag: v.optional(v.string()),
        topics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        utt_split: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        utterances: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(UsageBreakdownV1ResponseSchema),
  getV1ProjectsProjectIdBalances: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/balances',
      tags: ['balances'],
      summary: 'Get Project Balances',
      description: 'Generates a list of outstanding balances for the specified project',
      successDescription: 'A list of outstanding balances',
    })
    .input(v.object({ project_id: v.string() }))
    .output(ListProjectBalancesV1ResponseSchema),
  getV1ProjectsProjectIdBalancesBalanceId: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/balances/{balance_id}',
      tags: ['balances'],
      summary: 'Get a Project Balance',
      description: 'Retrieves details about the specified balance',
      successDescription: 'A specific balance',
    })
    .input(v.object({ project_id: v.string(), balance_id: v.string() }))
    .output(GetProjectBalanceV1ResponseSchema),
  getV1ProjectsProjectIdBillingBreakdown: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/billing/breakdown',
      tags: ['breakdown'],
      summary: 'Get Project Billing Breakdown',
      description:
        'Retrieves the billing summary for a specific project, with various filter options or by grouping options.',
      successDescription: 'Billing breakdown response',
    })
    .input(
      v.object({
        project_id: v.string(),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        accessor: v.optional(v.string()),
        deployment: v.optional(V1ProjectsProjectIdBillingBreakdownGetParametersDeploymentSchema),
        tag: v.optional(v.string()),
        line_item: v.optional(v.string()),
        grouping: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(V1ProjectsProjectIdBillingBreakdownGetParametersGroupingSchemaItemsSchema),
          ),
        ),
      }),
    )
    .output(BillingBreakdownV1ResponseSchema),
  getV1ProjectsProjectIdBillingFields: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/billing/fields',
      tags: ['fields'],
      summary: 'List Project Billing Fields',
      description:
        'Lists the accessors, deployment types, tags, and line items used for billing data in the specified time period. Use this endpoint if you want to filter your results from the Billing Breakdown endpoint and want to know what filters are available.',
      successDescription: 'A list of billing fields for a specific project',
    })
    .input(
      v.object({
        project_id: v.string(),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    )
    .output(ListBillingFieldsV1ResponseSchema),
  getV1ProjectsProjectIdPurchases: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/purchases',
      tags: ['purchases'],
      summary: 'List Project Purchases',
      description: 'Returns the original purchased amount on an order transaction',
      successDescription: 'A list of purchases for a specific project',
    })
    .input(
      v.object({
        project_id: v.string(),
        limit: v.optional(
          v.pipe(
            v.optional(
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
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
      }),
    )
    .output(ListProjectPurchasesV1ResponseSchema),
  getV1ProjectsProjectIdSelfHostedDistributionCredentials: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/self-hosted/distribution/credentials',
      tags: ['distributionCredentials'],
      summary: 'List Project Self-Hosted Distribution Credentials',
      description: 'Lists sets of distribution credentials for the specified project',
      successDescription: 'A list of distribution credentials for a specific project',
    })
    .input(v.object({ project_id: v.string() }))
    .output(ListProjectDistributionCredentialsV1ResponseSchema),
  postV1ProjectsProjectIdSelfHostedDistributionCredentials: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project_id}/self-hosted/distribution/credentials',
      tags: ['distributionCredentials'],
      summary: 'Create a Project Self-Hosted Distribution Credential',
      description: 'Creates a set of distribution credentials for the specified project',
      successDescription: 'Single distribution credential',
    })
    .input(
      v.object({
        project_id: v.string(),
        scopes: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersScopesSchemaItemsSchema,
              ),
            ),
            ['self-hosted:products'],
          ),
        ),
        provider: v.optional(
          v.optional(
            V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersProviderSchema,
            'quay',
          ),
        ),
        comment: v.optional(
          v.pipe(v.string(), v.description('Optional comment about the credentials')),
        ),
      }),
    )
    .output(CreateProjectDistributionCredentialsV1ResponseSchema),
  getV1ProjectsProjectIdSelfHostedDistributionCredentialsDistributionCredentialsId: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/self-hosted/distribution/credentials/{distribution_credentials_id}',
      tags: ['distributionCredentials'],
      summary: 'Get a Project Self-Hosted Distribution Credential',
      description: 'Returns a set of distribution credentials for the specified project',
      successDescription: 'Single distribution credential',
    })
    .input(v.object({ project_id: v.string(), distribution_credentials_id: v.string() }))
    .output(GetProjectDistributionCredentialsV1ResponseSchema),
  deleteV1ProjectsProjectIdSelfHostedDistributionCredentialsDistributionCredentialsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/projects/{project_id}/self-hosted/distribution/credentials/{distribution_credentials_id}',
      tags: ['distributionCredentials'],
      summary: 'Delete a Project Self-Hosted Distribution Credential',
      description: 'Deletes a set of distribution credentials for the specified project',
      successDescription: 'Single distribution credential',
    })
    .input(v.object({ project_id: v.string(), distribution_credentials_id: v.string() }))
    .output(GetProjectDistributionCredentialsV1ResponseSchema),
  postV1AuthGrant: oc
    .route({
      method: 'POST',
      path: '/v1/auth/grant',
      tags: ['tokens'],
      summary: 'Token-based Authentication',
      description:
        'Generates a temporary JSON Web Token (JWT) with a 30-second (by default) TTL and usage::write permission for core voice APIs, requiring an API key with Member or higher authorization. Tokens created with this endpoint will not work with the Manage APIs.',
      successDescription: 'Grant response',
    })
    .input(GrantV1RequestSchema)
    .output(GrantV1ResponseSchema),
  postV2Speak: oc
    .route({
      method: 'POST',
      path: '/v2/speak',
      tags: ['audio'],
      summary: 'Flux Text to Speech (batch)',
      description:
        "Synthesize a complete block of text into a single audio response using Deepgram's Flux TTS batch (REST) API. Use this for pre-rendering fixed audio (IVR prompts, notifications, narration) where the whole text is known up front and you don't need incremental playback or interruption.",
      successDescription:
        'Returns the synthesized audio in the requested encoding as a binary stream. When a `callback` URL is supplied, the request is processed asynchronously and the response body is instead a JSON acknowledgement (Content-Type `application/json`) of the form {"request_id": "..."}, with the audio delivered to the callback URL. Because this endpoint is typed as a binary audio stream, SDK callers that set `callback` receive this JSON acknowledgement through the audio byte iterator as raw bytes and must join the chunks and parse `request_id` themselves.',
    })
    .input(
      v.object({
        callback: v.optional(v.string()),
        callback_method: v.optional(v.optional(V2SpeakPostParametersCallbackMethodSchema, 'POST')),
        mip_opt_out: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        tag: v.optional(V2SpeakPostParametersTagSchema),
        bit_rate: v.optional(
          v.pipe(
            v.optional(V2SpeakPostParametersBitRateSchema, '48000'),
            v.metadata({ default: 48000 }),
          ),
        ),
        container: v.optional(v.optional(V2SpeakPostParametersContainerSchema, 'wav')),
        encoding: v.optional(v.optional(V2SpeakPostParametersEncodingSchema, 'mp3')),
        expressivity: v.optional(
          v.pipe(
            v.optional(V2SpeakPostParametersExpressivitySchema, '0'),
            v.metadata({ default: 0 }),
          ),
        ),
        model: v.string(),
        normalize_volume: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        sample_rate: v.optional(
          v.pipe(
            v.optional(V2SpeakPostParametersSampleRateSchema, '24000'),
            v.metadata({ default: 24000 }),
          ),
        ),
        speed: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 0.5, maximum: 1.5, multipleOf: 0.05 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(0.5),
                v.maxValue(1.5),
                v.multipleOf(0.05),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        priority: v.optional(V2SpeakPostParametersPrioritySchema),
        text: v.pipe(
          v.string(),
          v.description(
            'The text content to be converted to speech. For English, German, Dutch, French, Hindi, Italian, Japanese, Portuguese, Russian and Spanish, the server normalizes the text (numbers, dates, abbreviations) before synthesis; the other languages are in Early Access without text normalization, so write numbers and dates out in words. May contain inline pause controls (`\\{pause:500ms\\}`, 500-3000 ms in 100 ms steps, at most 8 per request) and inline pronunciation controls (`\\{"word": "...", "pronounce": "<IPA>"\\}`, Early Access). Pronunciation cannot be combined with pause or with a `speed` other than `1.0`, and `speed` is capped at `1.15` when a pause is present. See [Speed, Pause, Pronunciation](/docs/tts-voice-controls).',
          ),
        ),
      }),
    )
    .output(SpeakV2AcceptedResponseSchema),
}
